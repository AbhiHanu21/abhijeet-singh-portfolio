
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-slate-500 text-sm">
        <div>
          &copy; {new Date().getFullYear()} Abhijeet Singh. All rights reserved.
        </div>
        <div className="flex items-center gap-2">
          Made with <span className="text-red-500">❤️</span> using React
        </div>
      </div>
    </footer>
  );
};

export default Footer;
