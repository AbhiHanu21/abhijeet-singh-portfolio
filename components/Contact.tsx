
import React from 'react';

const Contact: React.FC = () => {
  const email = "abhijeetchhaunkar@gmail.com";

  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto text-center">
      <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="space-y-4">
          <div className="inline-block px-4 py-1.5 rounded-full glass-effect text-sky-400 text-[10px] font-bold uppercase tracking-widest border border-sky-500/20">
            Available for Opportunities
          </div>
          <h2 className="text-5xl md:text-8xl font-extrabold tracking-tighter">
            Let's <span className="gradient-text">Talk.</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            I'm currently looking for new challenges and collaborations. 
            If you have a project in mind or just want to say hi, feel free to drop me a line.
          </p>
        </div>

        <div className="relative inline-block group">
          <div className="absolute inset-0 bg-sky-500 rounded-3xl blur-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-500"></div>
          <a 
            href={`mailto:${email}`}
            className="relative block glass-effect px-8 md:px-16 py-8 md:py-12 rounded-[2.5rem] border border-white/10 hover:border-sky-500/30 transition-all duration-500 shadow-2xl hover:shadow-sky-500/10 group active:scale-[0.98]"
          >
            <div className="flex flex-col items-center gap-4">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 group-hover:text-sky-400 transition-colors">
                Official Email Coordinate
              </span>
              <span className="text-2xl md:text-4xl font-bold text-slate-100 selection:bg-sky-500/30">
                {email}
              </span>
              <div className="mt-4 w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-sky-500 group-hover:text-white transition-all duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                </svg>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
