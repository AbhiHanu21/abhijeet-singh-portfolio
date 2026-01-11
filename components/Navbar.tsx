
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;

      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between glass-effect rounded-full px-8 py-3 shadow-xl border border-white/5">
        <a 
          href="#home"
          className="text-xl font-bold tracking-tighter outline-none"
        >
          <span className="gradient-text">ABHIJEET.</span>
        </a>
        
        <div className="hidden md:flex space-x-8 text-[11px] font-bold uppercase tracking-widest">
          {navItems.map((item) => (
            <a 
              key={item.id}
              href={`#${item.id}`}
              className={`transition-all duration-300 outline-none hover:text-white ${
                activeSection === item.id 
                  ? 'text-sky-400' 
                  : 'text-slate-500'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Removed Hire Me Button as requested */}
        <div className="w-[100px] md:hidden"></div> {/* Spacer for mobile alignment if needed */}
      </div>
    </nav>
  );
};

export default Navbar;
