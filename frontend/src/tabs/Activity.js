import React, { useState, useEffect } from 'react';

let sharedData = null;
let sharedLoading = false;
let listeners = [];

const notifyListeners = () => {
  listeners.forEach(fn => fn());
};

function Mobile() {
  const [data, setData] = useState(sharedData);
  const [loading, setLoading] = useState(sharedLoading);
  const [productId, setProductId] = useState(1);

  useEffect(() => {
    const listener = () => {
      setData(sharedData);
      setLoading(sharedLoading);
    };
    listeners.push(listener);
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  }, []);

  const loadRecommendations = async () => {
    sharedLoading = true;
    notifyListeners();
    try {
      const response = await fetch(`http://localhost:8000/api/recommendations/${productId}`);
      const result = await response.json();
      sharedData = result;
    } catch (error) {
      console.error('Error:', error);
    }
    sharedLoading = false;
    notifyListeners();
  };

  return (
    <div className="p-4 pb-6">
      <h2 className="text-2xl font-bold mb-2 text-gray-800">Recommendations</h2>
      <p className="text-sm text-gray-500 mb-4">
        "Users who bought this also bought..."
      </p>

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2 text-gray-700">Select Product:</label>
        <select
          value={productId}
          onChange={(e) => setProductId(Number(e.target.value))}
          className="w-full border-2 border-gray-300 rounded-xl p-3 bg-white text-gray-800 font-medium focus:border-orange-500 focus:outline-none"
        >
          <option value={1}>📱 iPhone 15</option>
          <option value={2}>📺 Samsung TV</option>
          <option value={3}>☕ Coffee Maker</option>
          <option value={4}>🥤 Blender</option>
        </select>
      </div>

      <button
        onClick={loadRecommendations}
        disabled={loading}
        className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3.5 rounded-xl font-semibold mb-4 disabled:opacity-50 shadow-lg hover:shadow-xl transition-all"
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Loading...
          </span>
        ) : 'Get Recommendations'}
      </button>

      {data && (
        <div className="space-y-3">
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">PG</div>
              <div>
                <h3 className="font-bold text-gray-800">PostgreSQL</h3>
                <p className="text-xs text-gray-500">Complex JOIN query</p>
              </div>
            </div>
            {data.postgres.recommendations.length > 0 ? (
              <div className="space-y-2">
                {data.postgres.recommendations.map((rec) => {
                  const imageMap = {
                    1: '/images/ip-15.png',
                    2: '/images/samsung-tv.png',
                    3: '/images/coffee-maker.png',
                    4: '/images/blender.png'
                  };
                  return (
                    <div key={rec.id} className="bg-white p-3 rounded-lg border border-blue-200 flex justify-between items-center gap-2">
                      <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center p-1 flex-shrink-0">
                        <img 
                          src={imageMap[rec.id]} 
                          alt={rec.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            console.error('Image failed to load:', imageMap[rec.id]);
                            e.target.onerror = null;
                            e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><text x="50%" y="50%" text-anchor="middle" dy=".3em" font-size="30">📦</text></svg>';
                          }}
                        />
                      </div>
                      <p className="font-semibold text-sm text-gray-800 flex-1">{rec.name}</p>
                      <p className="text-orange-600 font-bold">${rec.price}</p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-2">No recommendations</p>
            )}
          </div>

          <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">MG</div>
              <div>
                <h3 className="font-bold text-gray-800">MongoDB</h3>
                <p className="text-xs text-gray-500">Pre-computed array</p>
              </div>
            </div>
            {data.mongo.recommendations.length > 0 ? (
              <div className="space-y-2">
                {data.mongo.recommendations.map((rec) => {
                  const imageMap = {
                    1: '/images/ip-15.png',
                    2: '/images/samsung-tv.png',
                    3: '/images/coffee-maker.png',
                    4: '/images/blender.png'
                  };
                  return (
                    <div key={rec._id} className="bg-white p-3 rounded-lg border border-green-200 flex justify-between items-center gap-2">
                      <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center p-1 flex-shrink-0">
                        <img 
                          src={imageMap[rec._id]} 
                          alt={rec.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            console.error('Image failed to load:', imageMap[rec._id]);
                            e.target.onerror = null;
                            e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><text x="50%" y="50%" text-anchor="middle" dy=".3em" font-size="30">📦</text></svg>';
                          }}
                        />
                      </div>
                      <p className="font-semibold text-sm text-gray-800 flex-1">{rec.name}</p>
                      <p className="text-orange-600 font-bold">${rec.price}</p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-2">No recommendations</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Stats() {
  const [data, setData] = useState(sharedData);
  const [loading, setLoading] = useState(sharedLoading);

  useEffect(() => {
    const listener = () => {
      setData(sharedData);
      setLoading(sharedLoading);
    };
    listeners.push(listener);
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  }, []);

  return (
    <div className="text-white">
      <h1 className="text-4xl font-bold mb-4">ACTIVITY: Recommendations</h1>
      <p className="text-xl text-gray-300 mb-8">
        Relational queries vs Pre-computed arrays
      </p>

      {!data && (
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-gray-400 text-lg">Select a product and click "Get Recommendations"</p>
        </div>
      )}

      {loading && (
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-yellow-400 text-lg">⏳ Loading recommendations...</p>
        </div>
      )}

      {data && (
        <div className="space-y-6">
          {/* Performance Comparison */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4">⚡ Query Performance</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-lg font-semibold">PostgreSQL (JOIN)</span>
                  <span className="text-blue-400 text-2xl font-bold">{data.postgres.time_ms}ms</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-8">
                  <div
                    className="bg-blue-500 h-8 rounded-full transition-all flex items-center justify-end pr-3"
                    style={{ width: `${Math.min((data.postgres.time_ms / Math.max(data.postgres.time_ms, data.mongo.time_ms)) * 100, 100)}%` }}
                  >
                    <span className="text-white text-sm font-bold">{data.postgres.time_ms}ms</span>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-lg font-semibold">MongoDB (Array Lookup)</span>
                  <span className="text-green-400 text-2xl font-bold">{data.mongo.time_ms}ms</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-8">
                  <div
                    className="bg-green-500 h-8 rounded-full transition-all flex items-center justify-end pr-3"
                    style={{ width: `${Math.min((data.mongo.time_ms / Math.max(data.postgres.time_ms, data.mongo.time_ms)) * 100, 100)}%` }}
                  >
                    <span className="text-white text-sm font-bold">{data.mongo.time_ms}ms</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <p className="text-3xl font-bold text-yellow-400">
                {data.mongo.time_ms < data.postgres.time_ms ? 
                  `MongoDB is ${(data.postgres.time_ms / data.mongo.time_ms).toFixed(1)}x faster` :
                  `PostgreSQL is ${(data.mongo.time_ms / data.postgres.time_ms).toFixed(1)}x faster`
                }
              </p>
            </div>
          </div>

          {/* Results Comparison */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4">📦 Recommendations Found</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-900 p-4 rounded-lg text-center">
                <p className="text-sm text-gray-300 mb-2">PostgreSQL</p>
                <p className="text-4xl font-bold text-blue-400">{data.postgres.recommendations.length}</p>
                <p className="text-sm text-gray-300 mt-2">products</p>
                <p className="text-xs text-gray-400 mt-2">{data.postgres.query_type}</p>
                <p className="text-lg font-bold text-blue-400 mt-1">{data.postgres.tables_scanned} tables</p>
              </div>
              <div className="bg-green-900 p-4 rounded-lg text-center">
                <p className="text-sm text-gray-300 mb-2">MongoDB</p>
                <p className="text-4xl font-bold text-green-400">{data.mongo.recommendations.length}</p>
                <p className="text-sm text-gray-300 mt-2">products</p>
                <p className="text-xs text-gray-400 mt-2">{data.mongo.query_type}</p>
                <p className="text-lg font-bold text-green-400 mt-1">{data.mongo.collections_scanned} collection</p>
              </div>
            </div>
          </div>

          {/* PostgreSQL Details */}
          <div className="bg-blue-900 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-blue-300">PostgreSQL - Relational Query</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-400 mb-1">Query Type:</p>
                <p className="text-lg font-semibold">Multi-table JOIN with DISTINCT</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">SQL Query:</p>
                <pre className="bg-gray-900 p-3 rounded text-xs overflow-x-auto font-mono">
                  {data.postgres.query}
                </pre>
              </div>
              <div className="bg-blue-950 p-4 rounded">
                <p className="font-bold text-blue-300 mb-2">How it works:</p>
                <p className="text-sm">Finds users who bought this product, then finds other products those users bought. Dynamic and always current.</p>
              </div>
            </div>
          </div>

          {/* MongoDB Details */}
          <div className="bg-green-900 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-green-300">MongoDB - Pre-computed Data</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-400 mb-1">Query Type:</p>
                <p className="text-lg font-semibold">Array field lookup with $in operator</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">MongoDB Query:</p>
                <pre className="bg-gray-900 p-3 rounded text-xs overflow-x-auto font-mono">
                  {data.mongo.query}
                </pre>
              </div>
              <div className="bg-green-950 p-4 rounded">
                <p className="font-bold text-green-300 mb-2">How it works:</p>
                <p className="text-sm">Related products are pre-computed and stored in an array. Simple lookup, no joins needed. Requires periodic updates.</p>
              </div>
            </div>
          </div>

          {/* Trade-off Analysis */}
          <div className="bg-purple-900 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-purple-300">📊 Trade-off Analysis</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-bold text-blue-300">PostgreSQL Advantage:</p>
                <p>Dynamic queries always reflect current data. Complex relationships handled natively. No data duplication.</p>
              </div>
              <div>
                <p className="font-bold text-green-300">MongoDB Advantage:</p>
                <p>Faster reads with pre-computed data. Scales better for high-traffic scenarios. Simpler queries.</p>
              </div>
              <div>
                <p className="font-bold text-yellow-300">Trade-off:</p>
                <p>SQL: Slower but always current. NoSQL: Faster but requires background jobs to update relationships.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const Activity = { Mobile, Stats };
export default Activity;
