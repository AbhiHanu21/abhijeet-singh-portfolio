
import React, { useState, useEffect } from 'react';
import { PROJECTS } from '../constants';
import { GoogleGenAI } from "@google/genai";

// Simulated AI Demo for Cognify
const CognifyDemo = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Act as a Technical Documentation Assistant. Answer this question based on "best practices": "${query}"`,
      });
      setResult(response.text || 'No response from AI');
    } catch (error) {
      setResult('AI demo requires a valid API_KEY. Semantic search simulated: Searching internal vector DB...');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2">
        <label className="text-[10px] font-bold uppercase text-slate-500">Natural Language Search</label>
        <div className="flex gap-2">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="How do I setup Docker for Next.js?"
            className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-500 transition-all"
          />
          <button 
            onClick={askAI}
            disabled={loading || !query}
            className="bg-sky-500 hover:bg-sky-600 disabled:opacity-50 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-sky-500/20 active:scale-95"
          >
            {loading ? 'Analyzing...' : 'Search'}
          </button>
        </div>
      </div>
      {result && (
        <div className="p-5 bg-sky-500/5 rounded-2xl border border-sky-500/20 text-sm text-slate-300 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-2 mb-2 text-sky-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/><path d="M12 7v5l3 3"/></svg>
            <span className="text-[10px] font-bold uppercase tracking-widest">AI Synthesis</span>
          </div>
          <p className="whitespace-pre-wrap leading-relaxed">{result}</p>
        </div>
      )}
    </div>
  );
};

// Simulated Real-estate Demo for Solis
const SolisDemo = () => {
  const [filter, setFilter] = useState('All');
  const properties = [
    { id: 1, type: 'Villa', name: 'Azure Heights', price: '$4.2M', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400' },
    { id: 2, type: 'Penthouse', name: 'Luminary Loft', price: '$2.8M', img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h4 className="text-xl font-bold">Solis Luxury Portals</h4>
          <p className="text-xs text-slate-500 mt-1">Found 12 properties in Los Angeles</p>
        </div>
        <div className="flex gap-2">
          {['All', 'Villa', 'Penthouse'].map(t => (
            <button 
              key={t}
              onClick={() => setFilter(t)}
              className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-all ${filter === t ? 'bg-sky-500 border-sky-500 text-white' : 'border-white/10 text-slate-400 hover:border-white/20'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {properties.filter(p => filter === 'All' || p.type === filter).map(p => (
          <div key={p.id} className="group relative rounded-2xl overflow-hidden border border-white/5 bg-slate-900/50">
            <img src={p.img} alt={p.name} className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-sky-400">{p.price}</div>
            <div className="p-4">
              <div className="text-[10px] font-bold uppercase text-slate-500 mb-1">{p.type}</div>
              <div className="text-sm font-bold text-slate-200">{p.name}</div>
              <button className="mt-3 w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-colors">Start 3D Tour</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Simulated ERP Demo for Veloce
const VeloceDemo = () => {
  const [metrics, setMetrics] = useState({ inventory: 842, throughput: 12.4, status: 'Online' });
  
  useEffect(() => {
    const timer = setInterval(() => {
      setMetrics(m => ({
        ...m,
        inventory: m.inventory + Math.floor(Math.random() * 5 - 2),
        throughput: Math.max(8, m.throughput + (Math.random() - 0.5) * 2)
      }));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-950 p-4 rounded-2xl border border-white/5 shadow-inner">
          <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">SKU Count</div>
          <div className="text-2xl font-black text-slate-100 tabular-nums">{metrics.inventory}</div>
        </div>
        <div className="bg-slate-950 p-4 rounded-2xl border border-white/5 shadow-inner">
          <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">Throughput</div>
          <div className="text-2xl font-black text-green-400 tabular-nums">{metrics.throughput.toFixed(1)}<span className="text-xs ml-1 font-medium">tx/s</span></div>
        </div>
        <div className="bg-slate-950 p-4 rounded-2xl border border-white/5 shadow-inner">
          <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">Engine</div>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-2 h-2 rounded-full bg-sky-500 animate-ping"></div>
            <span className="text-sm font-bold text-sky-400">{metrics.status}</span>
          </div>
        </div>
      </div>
      <div className="h-40 bg-slate-950 rounded-2xl border border-white/5 relative overflow-hidden p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Real-time Transaction Bus</span>
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-sky-500/40 rounded-full"></div>
            <div className="w-1 h-1 bg-sky-500/40 rounded-full"></div>
            <div className="w-1 h-1 bg-sky-500/40 rounded-full"></div>
          </div>
        </div>
        <div className="space-y-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-3 text-[10px] font-mono text-slate-400 bg-white/5 p-2 rounded-lg border border-white/5 animate-in slide-in-from-left duration-500" style={{ animationDelay: `${i * 200}ms` }}>
              <span className="text-sky-500">[{new Date().toLocaleTimeString()}]</span>
              <span className="text-slate-200">TX_{Math.random().toString(36).substr(2, 5).toUpperCase()}</span>
              <span className="text-slate-500">SYNCED_TO_CORE_DB</span>
              <span className="ml-auto text-green-500 font-bold">200 OK</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const selectedProject = PROJECTS.find(p => p.id === selectedProjectId);

  const renderDemo = (id: string) => {
    switch (id) {
      case '1': return <VeloceDemo />;
      case '2': return <SolisDemo />;
      case '3': return <CognifyDemo />;
      default: return <p className="text-slate-400">Demo initialization failed.</p>;
    }
  };

  return (
    <section id="projects" className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 space-y-6">
          <div className="inline-block px-4 py-1.5 rounded-full glass-effect text-sky-400 text-[10px] font-bold uppercase tracking-widest border border-sky-500/20">
            Selected Work
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter">Case <span className="gradient-text">Studies.</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            From high-performance backend engines to immersive 3D frontend experiences. 
            Interactive simulations available for each.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className="group glass-effect rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-sky-500/20 hover:shadow-2xl hover:shadow-sky-500/5 transition-all duration-500 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80"></div>
                
                {/* Overlay with tags */}
                <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
                  {project.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[9px] font-black uppercase tracking-widest text-white/90 px-3 py-1 rounded bg-white/10 backdrop-blur-md border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-10 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-sky-400 transition-colors">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-1">
                  {project.description}
                </p>
                
                <div className="space-y-4 pt-6 border-t border-white/5">
                  <div className="flex flex-col gap-2">
                    {project.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] font-medium text-slate-500">
                        <div className="w-1 h-1 rounded-full bg-sky-500"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <button 
                    onClick={() => setSelectedProjectId(project.id)}
                    className="w-full mt-2 py-4 rounded-2xl bg-white text-slate-900 font-bold text-xs uppercase tracking-widest hover:bg-slate-100 transition-all shadow-xl shadow-white/5 active:scale-[0.98]"
                  >
                    Examine Architecture
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Realistic System Analysis Modal */}
      {selectedProjectId && selectedProject && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-6">
          <div 
            className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl" 
            onClick={() => setSelectedProjectId(null)}
          ></div>
          <div className="relative w-full max-w-3xl glass-effect rounded-[3rem] border border-white/10 shadow-[0_0_100px_rgba(56,189,248,0.1)] overflow-hidden animate-in fade-in zoom-in duration-500">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-10 border-b border-white/5">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-3xl font-black tracking-tighter text-slate-100">{selectedProject.title}</h3>
                  <span className="text-[10px] font-bold text-sky-400 bg-sky-400/10 px-2.5 py-1 rounded border border-sky-400/20">SYSTEM_ACTIVE</span>
                </div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Environment: Development v2.4.1</p>
              </div>
              <button 
                onClick={() => setSelectedProjectId(null)}
                className="w-12 h-12 rounded-2xl glass-effect border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:rotate-90 transition-transform duration-300"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="p-10 bg-slate-900/20">
              <div className="mb-8 p-4 rounded-2xl bg-sky-500/5 border border-sky-500/10">
                <p className="text-sm text-slate-400 leading-relaxed italic">
                  "This simulation environment provides a sandbox look at the core interaction models and data flows of the system."
                </p>
              </div>
              
              {renderDemo(selectedProjectId)}
            </div>

            {/* Modal Footer */}
            <div className="p-10 border-t border-white/5 bg-slate-950/50 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex gap-6 items-center">
                <div className="flex -space-x-3">
                  {selectedProject.tags.map((t, i) => (
                    <div key={t} className="w-10 h-10 rounded-full glass-effect border border-white/10 flex items-center justify-center bg-slate-900 text-[8px] font-bold text-slate-400" title={t}>
                      {t[0]}
                    </div>
                  ))}
                </div>
                <div className="text-[10px] text-slate-500 font-bold leading-tight">
                  TECH STACK <br /> <span className="text-slate-300">FULLY INTEGRATED</span>
                </div>
              </div>
              <button 
                onClick={() => setSelectedProjectId(null)}
                className="px-10 py-4 rounded-2xl bg-white text-slate-900 text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-all shadow-2xl active:scale-95"
              >
                Terminate Session
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;