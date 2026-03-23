
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <span className="text-2xl font-bold tracking-tight text-white">urlde.com</span>
          <p className="mt-2 max-w-xs text-sm">
            Professional URL shortening and link management for individuals and businesses.
          </p>
        </div>
        <div className="flex gap-8 text-sm">
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Report Abuse</a>
        </div>
        <div className="text-sm">
          © {new Date().getFullYear()} urlde.com. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
