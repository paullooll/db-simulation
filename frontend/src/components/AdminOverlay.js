import React, { useState } from 'react';

function AdminOverlay({ postgres, mongo }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-20 right-4 bg-purple-600 text-white rounded-full w-12 h-12 shadow-lg flex items-center justify-center text-xl"
      >
        🔧
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setIsOpen(false)}>
          <div className="bg-white rounded-lg p-4 m-4 max-w-md max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">Admin Overlay</h3>
              <button onClick={() => setIsOpen(false)} className="text-2xl">&times;</button>
            </div>

            <div className="space-y-4">
              <div className="border-b pb-3">
                <h4 className="font-bold text-blue-600 mb-2">PostgreSQL</h4>
                <div className="text-xs space-y-1">
                  <p><span className="font-semibold">Execution Time:</span> {postgres.time_ms}ms</p>
                  <p><span className="font-semibold">Query:</span></p>
                  <pre className="bg-gray-100 p-2 rounded overflow-x-auto text-[10px] font-mono">
                    {postgres.query}
                  </pre>
                </div>
              </div>

              <div className="border-b pb-3">
                <h4 className="font-bold text-green-600 mb-2">MongoDB</h4>
                <div className="text-xs space-y-1">
                  <p><span className="font-semibold">Execution Time:</span> {mongo.time_ms}ms</p>
                  <p><span className="font-semibold">Query:</span></p>
                  <pre className="bg-gray-100 p-2 rounded overflow-x-auto text-[10px] font-mono">
                    {mongo.query}
                  </pre>
                </div>
              </div>

              <div className="bg-purple-50 p-3 rounded">
                <p className="text-xs font-semibold mb-1">Resource Limits:</p>
                <p className="text-xs">CPU: 0.5 cores | RAM: 512MB (both DBs)</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AdminOverlay;
