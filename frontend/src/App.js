import React, { useState } from 'react';
import Home from './tabs/Home';
import Product from './tabs/Product';
import Cart from './tabs/Cart';
import Activity from './tabs/Activity';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="flex min-h-screen bg-gray-900">
      {/* Left Side - Performance Statistics */}
      <div className="flex-1 p-8 overflow-y-auto">
        {activeTab === 'home' && <Home.Stats />}
        {activeTab === 'product' && <Product.Stats />}
        {activeTab === 'cart' && <Cart.Stats />}
        {activeTab === 'activity' && <Activity.Stats />}
      </div>

      {/* Right Side - Mobile Interface */}
      <div className="flex items-start justify-center p-8 bg-gray-800 sticky top-0 h-screen overflow-y-auto">
        <div className="relative">
          {/* Phone Frame */}
          <div className="w-[375px] h-[812px] bg-black rounded-[60px] shadow-2xl p-3 relative">
            {/* Phone Notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[150px] h-[30px] bg-black rounded-b-3xl z-20"></div>
            
            {/* Screen */}
            <div className="w-full h-full bg-white rounded-[48px] overflow-hidden flex flex-col relative">
              {/* Status Bar */}
              <div className="bg-gradient-to-r from-orange-400 to-orange-600 px-6 pt-10 pb-3 text-white flex justify-between items-center relative z-10">
                <span className="text-sm font-semibold">9:41</span>
                <span className="text-base font-bold tracking-wide">DB-Battle</span>
                <div className="flex gap-1 items-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                  </svg>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                  </svg>
                </div>
              </div>

              {/* Content Area */}
              <div className="flex-1 overflow-y-auto bg-gray-50">
                {activeTab === 'home' && <Home.Mobile />}
                {activeTab === 'product' && <Product.Mobile />}
                {activeTab === 'cart' && <Cart.Mobile />}
                {activeTab === 'activity' && <Activity.Mobile />}
              </div>

              {/* Bottom Navigation */}
              <div className="bg-white border-t border-gray-200 flex justify-around py-3 px-2 shadow-lg">
                <button
                  onClick={() => setActiveTab('home')}
                  className={`flex flex-col items-center px-4 py-1 rounded-lg transition-all ${
                    activeTab === 'home' ? 'text-orange-500 bg-orange-50' : 'text-gray-400'
                  }`}
                >
                  <svg className="w-6 h-6 mb-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                  </svg>
                  <span className="text-xs font-medium">Home</span>
                </button>
                <button
                  onClick={() => setActiveTab('product')}
                  className={`flex flex-col items-center px-4 py-1 rounded-lg transition-all ${
                    activeTab === 'product' ? 'text-orange-500 bg-orange-50' : 'text-gray-400'
                  }`}
                >
                  <svg className="w-6 h-6 mb-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs font-medium">Product</span>
                </button>
                <button
                  onClick={() => setActiveTab('cart')}
                  className={`flex flex-col items-center px-4 py-1 rounded-lg transition-all ${
                    activeTab === 'cart' ? 'text-orange-500 bg-orange-50' : 'text-gray-400'
                  }`}
                >
                  <svg className="w-6 h-6 mb-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                  </svg>
                  <span className="text-xs font-medium">Cart</span>
                </button>
                <button
                  onClick={() => setActiveTab('activity')}
                  className={`flex flex-col items-center px-4 py-1 rounded-lg transition-all ${
                    activeTab === 'activity' ? 'text-orange-500 bg-orange-50' : 'text-gray-400'
                  }`}
                >
                  <svg className="w-6 h-6 mb-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                  </svg>
                  <span className="text-xs font-medium">Activity</span>
                </button>
              </div>
            </div>
            
            {/* Home Indicator */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full opacity-50"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
