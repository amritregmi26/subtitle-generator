import { useState, useRef, useEffect, useCallback } from 'react';
import { validateFile } from '../utils/fileValidator';
import WhisperWorker from '../workers/whisper.worker.js?worker';

export const useWhisper = () => {
  const [status, setStatus] = useState('idle');
  const [progress, setProgress] = useState(0);
  const [subtitles, setSubtitles] = useState([]);
  const [logs, setLogs] = useState([]);
  const workerRef = useRef(null);
  const currentFileRef = useRef(null);

  const addLog = useCallback((message) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  }, []);

  useEffect(() => {
    workerRef.current = new WhisperWorker();

    workerRef.current.onmessage = (event) => {
      const { status: workerStatus, progress: workerProgress, result, message, data, error } = event.data;

      if (workerStatus) setStatus(workerStatus);

      if (event.data.status === 'progress') {
        setProgress(event.data.progress);
      }

      if (data && typeof data === 'string') addLog(data);
      if (message) addLog(message);

      if (workerStatus === 'complete' && result) {
        addLog(`Transcription finished in ${(event.data.time / 1000).toFixed(2)}s`);
        
        if (result.chunks) {
          const formatted = result.chunks.map(chunk => ({
            start: chunk.timestamp[0],
            end: chunk.timestamp[1] || chunk.timestamp[0] + 1,
            text: chunk.text.trim()
          }));
          setSubtitles(formatted);
        }
      }

      if (error) {
        addLog(`Error: ${error}`);
        console.error('Worker error:', error);
      }
    };

    workerRef.current.onerror = (error) => {
      addLog(`Worker Critical Error: ${error.message}`);
      setStatus('error');
    };

    return () => {
      if (workerRef.current) {
        workerRef.current.terminate();
      }
    };
  }, [addLog]);

  const loadAudioFromFile = async (file) => {
    addLog('Loading audio file...');
    const arrayBuffer = await file.arrayBuffer();

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const tempCtx = new AudioContextClass();
    const audioBuffer = await tempCtx.decodeAudioData(arrayBuffer);
    await tempCtx.close();

    addLog(`Resampling to 16kHz: ${audioBuffer.duration.toFixed(2)}s`);

    const offlineCtx = new OfflineAudioContext(1, Math.ceil(audioBuffer.duration * 16000), 16000);
    const source = offlineCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(offlineCtx.destination);
    source.start();

    const renderedBuffer = await offlineCtx.startRendering();
    let channelData = renderedBuffer.getChannelData(0);

    // Normalize
    let maxVal = 0;
    for (let i = 0; i < channelData.length; i++) {
      const abs = Math.abs(channelData[i]);
      if (abs > maxVal) maxVal = abs;
    }
    if (maxVal > 0) {
      for (let i = 0; i < channelData.length; i++) {
        channelData[i] /= maxVal;
      }
    }

    const paddedData = new Float32Array(channelData.length + 16000);
    paddedData.set(channelData);
    
    return paddedData;
  };

  const processFile = (file) => {
    const validation = validateFile(file);
    if (!validation.isValid) {
      setStatus('error');
      addLog('Invalid file type.');
      return false;
    }

    currentFileRef.current = file;
    setStatus('idle');
    setSubtitles([]);
    setLogs([]);
    setProgress(0);
    addLog(`✓ Selected: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`);
    return true;
  };

  const startTranscription = async () => {
    if (!currentFileRef.current) return addLog('No file selected');

    try {
      setStatus('loading');
      const audioData = await loadAudioFromFile(currentFileRef.current);

      // Check for WebGPU support
      const device = navigator.gpu ? 'webgpu' : 'wasm';
      addLog(`Initializing model on [${device.toUpperCase()}]...`);

      workerRef.current.postMessage({ 
        type: 'load', 
        data: { device } 
      });

      await new Promise((resolve, reject) => {
        const checkStatus = (e) => {
          if (e.data.status === 'ready') {
            workerRef.current.removeEventListener('message', checkStatus);
            resolve();
          } else if (e.data.status === 'error') {
            reject(new Error(e.data.error));
          }
        };
        workerRef.current.addEventListener('message', checkStatus);
      });

      addLog('Processing audio...');
      workerRef.current.postMessage({
        type: 'run',
        data: {
          audio: audioData,
          language: 'en'
        }
      }, [audioData.buffer]);

    } catch (error) {
      addLog(`Error: ${error.message}`);
      setStatus('error');
    }
  };

  const reset = () => {
    setStatus('idle');
    setProgress(0);
    setSubtitles([]);
    setLogs([]);
    currentFileRef.current = null;
  };

  return { status, progress, subtitles, logs, processFile, startTranscription, reset, addLog };
};