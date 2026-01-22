
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-indigo-900 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">WV</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">WealthVision <span className="text-indigo-600 font-medium">India</span></h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Premium Advisory Services</p>
          </div>
        </div>
        <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-indigo-600 transition">Wealth Management</a>
          <a href="#" className="hover:text-indigo-600 transition">Corporate Banking</a>
          <a href="#" className="hover:text-indigo-600 transition">Private Equity</a>
        </nav>
        <div className="flex items-center space-x-4">
          <button className="text-xs font-semibold px-4 py-2 border border-slate-200 rounded-full hover:bg-slate-50 transition">Client Login</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
