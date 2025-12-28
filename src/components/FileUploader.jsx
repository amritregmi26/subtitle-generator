import { Upload, Loader2, FileAudio, CheckCircle2 } from 'lucide-react';

export const FileUploader = ({ file, onFileSelect, onProcess, status }) => {
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      onFileSelect(selectedFile);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
      <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
        <Upload size={24} />
        Upload Audio/Video
      </h2>
      
      <label className="block">
        <div className="border-2 border-dashed border-purple-300 rounded-lg p-8 text-center cursor-pointer hover:border-purple-400 transition-colors">
          <FileAudio className="mx-auto mb-4 text-purple-300" size={48} />
          <p className="text-white mb-2">Click to upload or drag and drop</p>
          <p className="text-sm text-purple-200">MP3, WAV, M4A, MP4, WebM, MOV (max 100MB)</p>
          <input
            type="file"
            className="hidden"
            accept="audio/*,video/*"
            onChange={handleFileChange}
          />
        </div>
      </label>

      {file && (
        <div className="mt-4 p-4 bg-white/5 rounded-lg">
          <p className="text-white font-medium">{file.name}</p>
          <p className="text-sm text-purple-200">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
        </div>
      )}

      <button
        onClick={onProcess}
        disabled={!file || status === 'loading' || status === 'processing'}
        className="w-full mt-4 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        {status === 'loading' || status === 'processing' ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            Processing...
          </>
        ) : (
          <>
            <CheckCircle2 size={20} />
            Generate Subtitles
          </>
        )}
      </button>
    </div>
  );
};
