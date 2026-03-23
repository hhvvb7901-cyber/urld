
import React from 'react';
import { Link2 } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="py-6 px-4 md:px-8 border-b border-gray-100 glass sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Link2 size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tight text-gray-900">urlde<span className="text-blue-600">.com</span></span>
        </div>
        <nav className="hidden md:flex gap-8 items-center">
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Features</a>
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">API</a>
          <button className="bg-gray-900 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 transition-all shadow-lg hover:shadow-blue-500/20">
            Login
          </button>
        </nav>
      </div>
    </header>
  );
};
