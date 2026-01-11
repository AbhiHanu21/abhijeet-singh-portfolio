
import React from 'react';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for fixed navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center px-6 pt-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 w-full">
        <div className="flex-1 space-y-8 text-center md:text-left z-10">
          <div className="inline-block px-4 py-1.5 rounded-full glass-effect text-sky-400 text-sm font-semibold border border-sky-500/20">
            Available for new projects
          </div>
          <h1 className="text-5xl md:text-8xl font-extrabold leading-tight tracking-tighter">
            I'm <span className="gradient-text">Abhijeet Singh</span>
            <br />
            Full Stack Developer
          </h1>
          <p className="text-xl text-slate-400 max-w-xl leading-relaxed mx-auto md:mx-0 font-medium">
            Engineering high-performance, accessible, and breathtaking web applications for the modern era.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start pt-6">
            <a 
              href="#projects"
              onClick={(e) => scrollToSection(e, 'projects')}
              className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 font-bold rounded-2xl hover:bg-slate-200 transition-all text-center shadow-xl shadow-white/5 active:scale-95 cursor-pointer"
            >
              Explore Portfolio
            </a>
            <a 
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="w-full sm:w-auto px-10 py-5 glass-effect font-bold rounded-2xl hover:bg-white/10 transition-all text-center border border-white/10 active:scale-95 cursor-pointer"
            >
              Get in Touch
            </a>
          </div>
        </div>
        
        <div className="relative group">
          <div className="absolute inset-0 bg-sky-500 rounded-full blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
          <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] rounded-[3rem] overflow-hidden border-2 border-white/10 shadow-2xl transition-all duration-700 group-hover:scale-[1.02] group-hover:-rotate-1">
            <img 
              src="https://i.postimg.cc/Y00hPL4P/Screenshot-2024-08-05-135129.png" 
              alt="Abhijeet Singh" 
              className="w-full h-full object-cover object-top"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800';
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;