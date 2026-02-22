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

  const loadCatalog = async () => {
    sharedLoading = true;
    notifyListeners();
    try {
      const response = await fetch('http://localhost:8000/api/catalog');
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
      <h2 className="text-2xl font-bold mb-2 text-gray-800">Product Catalog</h2>
      <p className="text-sm text-gray-500 mb-4">
        Compare database performance
      </p>

      <button
        onClick={loadCatalog}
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
        ) : 'Load Product Feed'}
      </button>

      {data && data.mongo.data && data.mongo.data.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-bold text-gray-700 text-sm uppercase tracking-wide">Featured Products</h3>
          {data.mongo.data.slice(0, 3).map((product) => {
            const imageMap = {
              1: '/images/ip-15.png',
              2: '/images/samsung-tv.png',
              3: '/images/coffee-maker.png',
              4: '/images/blender.png'
            };
            return (
              <div key={product._id} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 text-base">{product.name}</h4>
                    <p className="text-xs text-gray-500 mt-1">{product.category.name}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <p className="text-orange-600 font-bold text-lg">${product.price}</p>
                      <span className="text-xs text-gray-500">•</span>
                      <p className="text-sm text-gray-600">Stock: {product.stock}</p>
                    </div>
                  </div>
                  <div className="w-20 h-20 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl flex items-center justify-center p-2 flex-shrink-0">
                    <img 
                      src={imageMap[product._id]} 
                      alt={product.name}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        console.error('Image failed to load:', imageMap[product._id]);
                        e.target.onerror = null;
                        e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><text x="50%" y="50%" text-anchor="middle" dy=".3em" font-size="40">📱</text></svg>';
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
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
      <h1 className="text-4xl font-bold mb-4">HOME: Catalog Feed</h1>
      <p className="text-xl text-gray-300 mb-8">
        3-way JOIN vs Single Document Fetch
      </p>

      {!data && (
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-gray-400 text-lg">Click "Load Product Feed" on the mobile interface to see performance comparison</p>
        </div>
      )}

      {loading && (
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-yellow-400 text-lg">⏳ Loading...</p>
        </div>
      )}

      {data && (
        <div className="space-y-6">
          {/* Latency Comparison */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4">⚡ Latency Comparison</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-lg font-semibold">PostgreSQL (3-way JOIN)</span>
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
                  <span className="text-lg font-semibold">MongoDB (Single Document)</span>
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

          {/* PostgreSQL Details */}
          <div className="bg-blue-900 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-blue-300">PostgreSQL (RDBMS)</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-400 mb-1">Query Type:</p>
                <p className="text-lg font-semibold">3-way JOIN (Products + Reviews + Categories)</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Results:</p>
                <p className="text-lg font-semibold">{data.postgres.result_count} rows</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">SQL Query:</p>
                <pre className="bg-gray-900 p-3 rounded text-xs overflow-x-auto font-mono">
                  {data.postgres.query}
                </pre>
              </div>
            </div>
          </div>

          {/* MongoDB Details */}
          <div className="bg-green-900 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-green-300">MongoDB (NoSQL)</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-400 mb-1">Query Type:</p>
                <p className="text-lg font-semibold">Single Document Fetch (Denormalized)</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Results:</p>
                <p className="text-lg font-semibold">{data.mongo.result_count} documents</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">MongoDB Query:</p>
                <pre className="bg-gray-900 p-3 rounded text-xs overflow-x-auto font-mono">
                  {data.mongo.query}
                </pre>
              </div>
            </div>
          </div>

          {/* Query Complexity */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4">🔍 Query Complexity</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-900 p-4 rounded-lg">
                <p className="text-sm text-gray-300 mb-2">PostgreSQL</p>
                <p className="text-3xl font-bold text-blue-400">{data.postgres.joins}</p>
                <p className="text-sm text-gray-300">JOINs required</p>
                <p className="text-2xl font-bold text-blue-400 mt-2">{data.postgres.tables_accessed}</p>
                <p className="text-sm text-gray-300">Tables accessed</p>
              </div>
              <div className="bg-green-900 p-4 rounded-lg">
                <p className="text-sm text-gray-300 mb-2">MongoDB</p>
                <p className="text-3xl font-bold text-green-400">0</p>
                <p className="text-sm text-gray-300">JOINs required</p>
                <p className="text-2xl font-bold text-green-400 mt-2">{data.mongo.collections_accessed}</p>
                <p className="text-sm text-gray-300">Collections accessed</p>
              </div>
            </div>
          </div>

          {/* Trade-off Analysis */}
          <div className="bg-purple-900 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-purple-300">📊 Trade-off Analysis</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-bold text-blue-300">PostgreSQL Challenge:</p>
                <p>3-way JOIN across 4 tables. Each JOIN adds latency. Normalized data ensures consistency but slower reads.</p>
              </div>
              <div>
                <p className="font-bold text-green-300">MongoDB Advantage:</p>
                <p>Single collection read. All data embedded in one document. {data.mongo.time_ms < data.postgres.time_ms ? `${((data.postgres.time_ms / data.mongo.time_ms) - 1) * 100}% faster` : 'Optimized for reads'}.</p>
              </div>
              <div>
                <p className="font-bold text-yellow-300">Winner for this scenario:</p>
                <p>MongoDB - Read-heavy catalog feeds benefit massively from denormalized documents</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const Home = { Mobile, Stats };
export default Home;
