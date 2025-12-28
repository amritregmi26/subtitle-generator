export const LogViewer = ({ logs }) => {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
      <h2 className="text-xl font-semibold text-white mb-4">Processing Logs</h2>
      <div className="bg-black/30 rounded-lg p-4 h-64 overflow-y-auto font-mono text-sm">
        {logs.length === 0 ? (
          <p className="text-purple-300">Waiting for file upload...</p>
        ) : (
          logs.map((log, i) => (
            <p key={i} className="text-green-300 mb-1">{log}</p>
          ))
        )}
      </div>
    </div>
  );
};