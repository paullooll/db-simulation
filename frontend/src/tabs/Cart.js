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

  const startFlashSale = async () => {
    sharedLoading = true;
    notifyListeners();
    try {
      const response = await fetch('http://localhost:8000/api/flash-sale', {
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
      <h2 className="text-2xl font-bold mb-2 text-gray-800">Flash Sale</h2>
      <p className="text-sm text-gray-500 mb-4">
        Test ACID vs BASE consistency
      </p>

      <div className="bg-gradient-to-br from-red-500 to-orange-500 text-white rounded-2xl p-5 mb-4 shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs uppercase tracking-wide opacity-90 mb-1">⚡ FLASH SALE</p>
            <h3 className="font-bold text-2xl">iPhone 15</h3>
            <p className="text-xl font-bold mt-1">$999.99</p>
          </div>
          <div className="w-24 h-24 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center backdrop-blur-sm p-3 flex-shrink-0">
            <img 
              src="/images/ip-15.png"
              alt="iPhone 15"
              className="w-full h-full object-contain"
              onError={(e) => {
                console.error('Image failed to load: /images/ip-15.png');
                e.target.onerror = null;
                e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><text x="50%" y="50%" text-anchor="middle" dy=".3em" font-size="40">📱</text></svg>';
              }}
            />
          </div>
        </div>
        <div className="bg-white bg-opacity-20 rounded-xl p-3 backdrop-blur-sm">
          <p className="text-sm font-semibold mb-1">⚠️ Only 5 units available!</p>
          <p className="text-xs opacity-90">100 people trying to buy simultaneously...</p>
        </div>
      </div>

      <button
        onClick={startFlashSale}
        disabled={loading}
        className="w-full bg-gradient-to-r from-red-600 to-orange-600 text-white py-3.5 rounded-xl font-bold text-lg mb-4 disabled:opacity-50 shadow-lg hover:shadow-xl transition-all"
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Running Sale...
          </span>
        ) : 'Start Flash Sale'}
      </button>

      {data && (
        <div className="space-y-3">
          <div className={`rounded-xl p-4 border-2 ${data.postgres.oversold === 0 ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white text-xs font-bold shadow-sm">PG</div>
                <div>
                  <h3 className="font-bold text-gray-800">PostgreSQL</h3>
                  <p className="text-xs text-gray-500">ACID</p>
                </div>
              </div>
              <span className="text-4xl">{data.postgres.oversold === 0 ? '✅' : '❌'}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white rounded-lg p-2">
                <p className="text-xs text-gray-500">Sold</p>
                <p className="text-lg font-bold text-green-600">{data.postgres.successful_purchases}</p>
              </div>
              <div className="bg-white rounded-lg p-2">
                <p className="text-xs text-gray-500">Stock</p>
                <p className="text-lg font-bold text-gray-800">{data.postgres.final_stock}</p>
              </div>
              <div className="bg-white rounded-lg p-2">
                <p className="text-xs text-gray-500">Oversold</p>
                <p className={`text-lg font-bold ${data.postgres.oversold > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {data.postgres.oversold}
                </p>
              </div>
            </div>
          </div>

          <div className={`rounded-xl p-4 border-2 ${data.mongo.oversold === 0 ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center text-white text-xs font-bold shadow-sm">MG</div>
                <div>
                  <h3 className="font-bold text-gray-800">MongoDB</h3>
                  <p className="text-xs text-gray-500">BASE</p>
                </div>
              </div>
              <span className="text-4xl">{data.mongo.oversold === 0 ? '✅' : '❌'}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white rounded-lg p-2">
                <p className="text-xs text-gray-500">Sold</p>
                <p className="text-lg font-bold text-green-600">{data.mongo.successful_purchases}</p>
              </div>
              <div className="bg-white rounded-lg p-2">
                <p className="text-xs text-gray-500">Stock</p>
                <p className="text-lg font-bold text-gray-800">{data.mongo.final_stock}</p>
              </div>
              <div className="bg-white rounded-lg p-2">
                <p className="text-xs text-gray-500">Oversold</p>
                <p className={`text-lg font-bold ${data.mongo.oversold > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {data.mongo.oversold}
                </p>
              </div>
            </div>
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
      <h1 className="text-4xl font-bold mb-4">CART: Flash Sale - ACID vs BASE</h1>
      <p className="text-xl text-gray-300 mb-8">
        100 concurrent buyers, only 5 iPhones in stock
      </p>

      {!data && (
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-gray-400 text-lg">Click "Start Flash Sale" to test consistency models</p>
        </div>
      )}

      {loading && (
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-yellow-400 text-lg">⏳ Running 100 concurrent purchases...</p>
        </div>
      )}

      {data && (
        <div className="space-y-6">
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4">⚡ Execution Time</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-900 p-4 rounded-lg text-center">
                <p className="text-sm text-gray-300 mb-2">PostgreSQL</p>
                <p className="text-4xl font-bold text-blue-400">{data.postgres.time_ms}ms</p>
              </div>
              <div className="bg-green-900 p-4 rounded-lg text-center">
                <p className="text-sm text-gray-300 mb-2">MongoDB</p>
                <p className="text-4xl font-bold text-green-400">{data.mongo.time_ms}ms</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4">🎯 Consistency Test Results</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className={`p-6 rounded-lg ${data.postgres.oversold === 0 ? 'bg-green-900' : 'bg-red-900'}`}>
                <p className="text-sm text-gray-300 mb-2">PostgreSQL (ACID)</p>
                <p className="text-5xl mb-3">{data.postgres.oversold === 0 ? '✅' : '❌'}</p>
                <p className="text-2xl font-bold mb-2">{data.postgres.successful_purchases} sold</p>
                <p className="text-lg">Stock: {data.postgres.final_stock}</p>
                <p className="text-xl font-bold text-yellow-400 mt-2">Oversold: {data.postgres.oversold}</p>
              </div>
              <div className={`p-6 rounded-lg ${data.mongo.oversold === 0 ? 'bg-green-900' : 'bg-red-900'}`}>
                <p className="text-sm text-gray-300 mb-2">MongoDB (BASE)</p>
                <p className="text-5xl mb-3">{data.mongo.oversold === 0 ? '✅' : '❌'}</p>
                <p className="text-2xl font-bold mb-2">{data.mongo.successful_purchases} sold</p>
                <p className="text-lg">Stock: {data.mongo.final_stock}</p>
                <p className="text-xl font-bold text-yellow-400 mt-2">Oversold: {data.mongo.oversold}</p>
              </div>
            </div>
            <div className="mt-4 text-center">
              <p className="text-2xl font-bold text-yellow-400">
                {data.postgres.oversold === 0 && data.mongo.oversold > 0 ? 
                  `⚠️ MongoDB oversold by ${data.mongo.oversold} units due to race conditions!` :
                  data.postgres.oversold === 0 ? '✅ PostgreSQL prevented all overselling with ACID locks' : 'Testing consistency...'
                }
              </p>
            </div>
          </div>

          <div className="bg-blue-900 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-blue-300">PostgreSQL - ACID Transactions</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-400 mb-1">Transaction Model:</p>
                <p className="text-lg font-semibold">ACID (Atomicity, Consistency, Isolation, Durability)</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Locking Strategy:</p>
                <p className="text-lg font-semibold">SELECT FOR UPDATE (Row-level locking)</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Query:</p>
                <pre className="bg-gray-900 p-3 rounded text-xs overflow-x-auto font-mono">
                  {data.postgres.query}
                </pre>
              </div>
              <div className="bg-green-950 p-4 rounded">
                <p className="font-bold text-green-300 mb-2">✅ ACID Guarantees:</p>
                <p className="text-sm">Each transaction locks the row, checks stock, and updates atomically. No race conditions possible.</p>
              </div>
            </div>
          </div>

          <div className="bg-green-900 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-green-300">MongoDB - BASE Model</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-400 mb-1">Consistency Model:</p>
                <p className="text-lg font-semibold">BASE (Basically Available, Soft state, Eventual consistency)</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Locking Strategy:</p>
                <p className="text-lg font-semibold">Optimistic (No row locking by default)</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Query:</p>
                <pre className="bg-gray-900 p-3 rounded text-xs overflow-x-auto font-mono">
                  {data.mongo.query}
                </pre>
              </div>
              {data.mongo.oversold > 0 && (
                <div className="bg-red-950 p-4 rounded">
                  <p className="font-bold text-red-300 mb-2">⚠️ Race Condition Detected:</p>
                  <p className="text-sm">Multiple requests read stock=5 simultaneously, all pass the check, causing overselling. Eventual consistency trade-off.</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-purple-900 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-purple-300">📊 Trade-off Analysis</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-bold text-blue-300">PostgreSQL Advantage:</p>
                <p>Strong consistency guarantees. Perfect for financial transactions, inventory management, and scenarios where accuracy is critical.</p>
              </div>
              <div>
                <p className="font-bold text-green-300">MongoDB Trade-off:</p>
                <p>Higher throughput and availability, but eventual consistency can cause race conditions. Better for scenarios where slight inconsistency is acceptable.</p>
              </div>
              <div>
                <p className="font-bold text-yellow-300">Winner for this scenario:</p>
                <p>PostgreSQL - E-commerce inventory requires ACID guarantees to prevent overselling</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const Cart = { Mobile, Stats };
export default Cart;
