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

  const addProduct = async () => {
    sharedLoading = true;
    notifyListeners();
    try {
      const response = await fetch('http://localhost:8000/api/add-product', {
        method: 'POST'
      });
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
      <h2 className="text-2xl font-bold mb-2 text-gray-800">Schema Test</h2>
      <p className="text-sm text-gray-500 mb-4">
        Add product with custom attributes
      </p>

      <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-xl p-4 mb-4 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center shadow-sm p-2 flex-shrink-0">
            <img 
              src="/images/smart-fridge.png"
              alt="Smart Fridge"
              className="w-full h-full object-contain"
              onError={(e) => {
                console.error('Image failed to load: /images/smart-fridge.png');
                e.target.onerror = null;
                e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><text x="50%" y="50%" text-anchor="middle" dy=".3em" font-size="40">🧊</text></svg>';
              }}
            />
          </div>
          <div>
            <h3 className="font-bold text-gray-800 text-lg">Smart Fridge</h3>
            <p className="text-orange-600 font-bold text-xl">$1,299.99</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="bg-white rounded-lg p-2">
            <p className="text-xs text-gray-500">Stock</p>
            <p className="font-semibold text-gray-800">8 units</p>
          </div>
          <div className="bg-white rounded-lg p-2">
            <p className="text-xs text-gray-500">Category</p>
            <p className="font-semibold text-gray-800">Appliances</p>
          </div>
          <div className="bg-orange-50 rounded-lg p-2 border border-orange-200">
            <p className="text-xs text-orange-600">⚡ Voltage</p>
            <p className="font-semibold text-gray-800">220V</p>
          </div>
          <div className="bg-orange-50 rounded-lg p-2 border border-orange-200">
            <p className="text-xs text-orange-600">📡 WiFi</p>
            <p className="font-semibold text-gray-800">802.11ax</p>
          </div>
        </div>
      </div>

      <button
        onClick={addProduct}
        disabled={loading}
        className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3.5 rounded-xl font-semibold mb-4 disabled:opacity-50 shadow-lg hover:shadow-xl transition-all"
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Adding...
          </span>
        ) : 'Add Smart Fridge'}
      </button>

      {data && (
        <div className="space-y-3">
          <div className={`rounded-xl p-4 border-2 ${data.postgres.success ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">PG</div>
                <h3 className="font-bold text-gray-800">PostgreSQL</h3>
              </div>
              <span className="text-3xl">{data.postgres.success ? '✅' : '❌'}</span>
            </div>
            <p className="text-sm font-semibold text-gray-700">
              {data.postgres.success ? 'Success' : 'Schema Error'}
            </p>
          </div>

          <div className={`rounded-xl p-4 border-2 ${data.mongo.success ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">MG</div>
                <h3 className="font-bold text-gray-800">MongoDB</h3>
              </div>
              <span className="text-3xl">{data.mongo.success ? '✅' : '❌'}</span>
            </div>
            <p className="text-sm font-semibold text-gray-700">
              {data.mongo.success ? 'Success!' : 'Error'}
            </p>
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
      <h1 className="text-4xl font-bold mb-4">PRODUCT: Schema Flexibility</h1>
      <p className="text-xl text-gray-300 mb-8">
        Adding custom attributes without schema changes
      </p>

      {!data && (
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-gray-400 text-lg">Click "Add Smart Fridge" to test schema flexibility</p>
        </div>
      )}

      {loading && (
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-yellow-400 text-lg">⏳ Adding product...</p>
        </div>
      )}

      {data && (
        <div className="space-y-6">
          {/* Success/Failure Comparison */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4">✅ Schema Flexibility Test</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className={`p-6 rounded-lg ${data.postgres.success ? 'bg-green-900' : 'bg-red-900'}`}>
                <p className="text-sm text-gray-300 mb-2">PostgreSQL (RDBMS)</p>
                <p className="text-6xl mb-3">{data.postgres.success ? '✅' : '❌'}</p>
                <p className="text-2xl font-bold">{data.postgres.success ? 'Success' : 'FAILED'}</p>
                <p className="text-sm text-gray-300 mt-2">Rigid Schema</p>
              </div>
              <div className={`p-6 rounded-lg ${data.mongo.success ? 'bg-green-900' : 'bg-red-900'}`}>
                <p className="text-sm text-gray-300 mb-2">MongoDB (NoSQL)</p>
                <p className="text-6xl mb-3">{data.mongo.success ? '✅' : '❌'}</p>
                <p className="text-2xl font-bold">{data.mongo.success ? 'SUCCESS' : 'FAILED'}</p>
                <p className="text-sm text-gray-300 mt-2">Flexible Schema</p>
              </div>
            </div>
            <div className="mt-4 text-center">
              <p className="text-2xl font-bold text-yellow-400">
                {data.mongo.success && !data.postgres.success ? 
                  '🎯 MongoDB handles dynamic schemas without migrations!' :
                  'Testing schema flexibility...'
                }
              </p>
            </div>
          </div>

          {/* PostgreSQL Details */}
          <div className="bg-red-900 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-red-300">PostgreSQL (RDBMS) - RIGID SCHEMA</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-400 mb-1">Execution Time:</p>
                <p className="text-2xl font-bold text-red-400">{data.postgres.time_ms}ms</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Result:</p>
                <p className="text-lg font-semibold">{data.postgres.success ? 'Success' : 'SCHEMA ERROR'}</p>
              </div>
              {data.postgres.error && (
                <div>
                  <p className="text-sm text-gray-400 mb-1">Error Message:</p>
                  <pre className="bg-gray-900 p-3 rounded text-xs overflow-x-auto font-mono text-red-400">
                    {data.postgres.error.substring(0, 200)}
                  </pre>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-400 mb-1">Query Attempted:</p>
                <pre className="bg-gray-900 p-3 rounded text-xs overflow-x-auto font-mono">
                  {data.postgres.query}
                </pre>
              </div>
              <div className="bg-red-950 p-4 rounded">
                <p className="font-bold text-red-300 mb-2">❌ Why it failed:</p>
                <p className="text-sm">Columns "voltage" and "wifi_spec" don't exist in the products table. Requires ALTER TABLE migration to add new columns.</p>
              </div>
            </div>
          </div>

          {/* MongoDB Details */}
          <div className="bg-green-900 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-green-300">MongoDB (NoSQL) - FLEXIBLE SCHEMA</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-400 mb-1">Execution Time:</p>
                <p className="text-2xl font-bold text-green-400">{data.mongo.time_ms}ms</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Result:</p>
                <p className="text-lg font-semibold text-green-400">✅ SUCCESS</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Query:</p>
                <pre className="bg-gray-900 p-3 rounded text-xs overflow-x-auto font-mono">
                  {data.mongo.query}
                </pre>
              </div>
              <div className="bg-green-950 p-4 rounded">
                <p className="font-bold text-green-300 mb-2">✅ Why it succeeded:</p>
                <p className="text-sm">MongoDB's schema-less design allows adding new fields without migrations. Each document can have different fields.</p>
              </div>
            </div>
          </div>

          {/* Trade-off Analysis */}
          <div className="bg-purple-900 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-purple-300">📊 Trade-off Analysis</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-bold text-red-300">PostgreSQL Challenge:</p>
                <p>Rigid schema requires migrations for new fields. Downtime or careful planning needed for schema changes.</p>
              </div>
              <div>
                <p className="font-bold text-green-300">MongoDB Advantage:</p>
                <p>Dynamic schema allows rapid iteration. Perfect for evolving products with varying attributes.</p>
              </div>
              <div>
                <p className="font-bold text-yellow-300">Winner for this scenario:</p>
                <p>MongoDB - E-commerce catalogs with diverse product types benefit from schema flexibility</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const Product = { Mobile, Stats };
export default Product;
