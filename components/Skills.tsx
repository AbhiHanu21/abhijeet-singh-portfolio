
import React, { useState } from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = activeCategory === 'All' 
    ? SKILLS 
    : SKILLS.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <div className="md:w-1/3 space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold">Expertise <br/> & Tools</h2>
            <p className="text-slate-400">
              My technical foundation is built on modern standards and industry best practices. 
              I constantly update my toolkit to stay ahead in the rapidly evolving web landscape.
            </p>
            
            <div className="flex flex-wrap gap-2 pt-4">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                    activeCategory === cat 
                      ? 'bg-sky-500 border-sky-500 text-white shadow-lg shadow-sky-500/20' 
                      : 'glass-effect border-white/5 text-slate-400 hover:border-white/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          
          <div className="md:w-2/3 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {filteredSkills.map((skill) => (
              <div 
                key={skill.name} 
                className="glass-effect p-6 rounded-2xl border border-white/5 hover:border-sky-500/20 hover:translate-y-[-4px] transition-all group animate-in fade-in slide-in-from-bottom-2 duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-sky-500 group-hover:scale-150 transition-transform"></div>
                  <span className="font-semibold text-slate-200">{skill.name}</span>
                </div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1 block">
                  {skill.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
