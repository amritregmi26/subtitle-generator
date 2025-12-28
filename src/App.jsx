import { useState } from 'react';
import { useWhisper } from './hooks/useWhisper';
import { FileUploader } from './components/FileUploader';
import { LogViewer } from './components/LogViewer';
import { ProgressBar } from './components/ProgressBar';
import { SubtitlePreview } from './components/SubtitlePreview';
import { formatToSRT } from './utils/subtitleFormatter';

export default function SubtitleGenerator() {
  const [file, setFile] = useState(null);
  const {
    status,
    progress,
    subtitles,
    logs,
    processFile,
    startTranscription
  } = useWhisper();

  const handleFileSelect = (file) => {
    setFile(file);
    if (processFile(file)) {
      startTranscription();
    }
  };

  const handleProcess = () => {
    startTranscription(file);
  };

  const handleDownloadSRT = () => {
    formatToSRT(subtitles, file.name);
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Subtitle Generator</h1>
          <p className="text-purple-200">Client-side audio transcription</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <FileUploader 
            file={file}
            onFileSelect={handleFileSelect}
            onProcess={handleProcess}
            status={status}
          />
          
          <LogViewer logs={logs} />
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <ProgressBar progress={progress} status={status} />
        </div>

        <SubtitlePreview 
          subtitles={subtitles}
          fileName={file?.name || 'subtitles'}
          onDownloadSRT={handleDownloadSRT}
        />

      </div>
    </div>
  );
}