import { Download } from 'lucide-react';

export const ExportButtons = ({ subtitles, fileName, onDownloadSRT, onDownloadVTT }) => {
  if (subtitles.length === 0) return null;

  return (
    <div className="flex gap-2">
      <button
        onClick={onDownloadSRT}
        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center gap-2"
      >
        <Download size={18} />
        SRT
      </button>
    </div>
  );
};
