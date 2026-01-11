
import React from 'react';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row gap-16">
        <div className="md:w-1/3">
          <h2 className="text-3xl md:text-5xl font-bold leading-tight">
            Work <br /> <span className="gradient-text">History.</span>
          </h2>
          <p className="text-slate-400 mt-6 leading-relaxed">
            A track record of delivering scalable solutions and leading technical teams in fast-paced environments.
          </p>
        </div>
        
        <div className="md:w-2/3 space-y-12">
          {EXPERIENCES.map((exp, idx) => (
            <div key={exp.id} className="relative pl-8 group">
              {/* Timeline Line */}
              {idx !== EXPERIENCES.length - 1 && (
                <div className="absolute left-[11px] top-8 bottom-[-48px] w-[2px] bg-white/5"></div>
              )}
              
              {/* Timeline Dot */}
              <div className="absolute left-0 top-2 w-6 h-6 rounded-full glass-effect border border-white/10 flex items-center justify-center group-hover:border-sky-500/50 transition-colors">
                <div className="w-2 h-2 rounded-full bg-sky-500"></div>
              </div>
              
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-sky-400 transition-colors">{exp.role}</h3>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-500 bg-slate-900/50 px-3 py-1 rounded-full border border-white/5">{exp.period}</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm font-medium text-slate-400">
                  {exp.companyUrl ? (
                    <a 
                      href={exp.companyUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-sky-500/80 hover:text-sky-400 underline decoration-sky-500/30 underline-offset-4 transition-colors flex items-center gap-1"
                    >
                      {exp.company}
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
                    </a>
                  ) : (
                    <span className="text-sky-500/80">{exp.company}</span>
                  )}
                  <span className="text-slate-600">•</span>
                  <span>{exp.location}</span>
                </div>
                
                <ul className="space-y-3">
                  {exp.description.map((bullet, bIdx) => (
                    <li key={bIdx} className="text-slate-400 text-sm leading-relaxed flex gap-3">
                      <span className="text-sky-500 mt-1.5 shrink-0">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.skills.map(skill => (
                    <span key={skill} className="text-[10px] font-bold text-slate-500 border border-white/5 px-2 py-0.5 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;