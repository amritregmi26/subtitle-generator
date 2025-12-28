import { ExportButtons } from "./ExportButtons";
import { formatTime } from "../utils/timeFormatter";

export const SubtitlePreview = ({ subtitles, fileName, onDownloadSRT, onDownloadVTT }) => {
  if (subtitles.length === 0) return null;

  return (
    <div className="mt-6 bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white">Generated Subtitles</h2>
        <ExportButtons 
          subtitles={subtitles} 
          fileName={fileName}
          onDownloadSRT={onDownloadSRT} 
          onDownloadVTT={onDownloadVTT} 
        />
      </div>

      <div className="bg-black/30 rounded-lg p-4 max-h-96 overflow-y-auto">
        {subtitles.map((sub, index) => (
          <div key={index} className="mb-4 pb-4 border-b border-white/10 last:border-0">
            <p className="text-purple-300 text-sm mb-1">
              {formatTime(sub.start)} → {formatTime(sub.end)}
            </p>
            <p className="text-white">{sub.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
