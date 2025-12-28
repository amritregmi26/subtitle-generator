import { formatTime } from "./timeFormatter";

export const formatToSRT = (subtitles, fileName) => {
  let srtContent = '';
  subtitles.forEach((sub, index) => {
    srtContent += `${index + 1}\n`;
    srtContent += `${formatTime(sub.start)} --> ${formatTime(sub.end)}\n`;
    srtContent += `${sub.text}\n\n`;
  });

  const blob = new Blob([srtContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${fileName.split('.')[0]}.srt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};