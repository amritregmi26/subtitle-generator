export const ProgressBar = ({ progress, status }) => {
  if (status !== 'loading' && status !== 'processing') return null;

  return (
    <div className="mt-4">
      <div className="w-full bg-white/10 rounded-full h-2">
        <div
          className="bg-purple-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-center text-purple-200 mt-2">{progress}%</p>
    </div>
  );
};