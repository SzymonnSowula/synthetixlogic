import React from 'react';
import { Cpu, Github, ExternalLink } from 'lucide-react';

export default function AuraHeader() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center glass-panel m-4 rounded-2xl">
      <div className="flex items-center gap-2">
        <div className="p-2 bg-primary/20 rounded-lg">
          <Cpu className="w-6 h-6 text-primary-light" />
        </div>
        <span className="font-display font-bold text-xl tracking-tight">
          Cosmos<span className="text-primary-light italic">Logic</span> AI
        </span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
        <a href="#" className="hover:text-white transition-colors">Documentation</a>
        <a href="#" className="hover:text-white transition-colors">How it works</a>
        <a href="https://github.com/SzymonnSowula" className="flex items-center gap-2 hover:text-white transition-colors">
          <Github className="w-4 h-4" />
          Source
        </a>
      </div>
      
      <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-opacity-90 transition-all flex items-center gap-2 group">
        Join Waitlist
        <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </button>
    </nav>
  );
}
