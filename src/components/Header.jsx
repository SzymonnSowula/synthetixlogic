import React from 'react';

export default function Header({ onOpenProtocol }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex justify-between items-end border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="flex flex-col">
        <span className="font-bold text-sm tracking-[0.2em] uppercase">
          Synthetix<span className="opacity-30">.Logic</span>
        </span>
        <span className="text-[10px] text-secondary tracking-widest uppercase mt-1">Groq Api Powered</span>
      </div>
      
      <div className="flex items-center gap-12 text-[10px] font-medium tracking-widest uppercase text-secondary">
        <button onClick={() => 
        alert('Archive: Data persistence coming soon.')} 
        className="hover:text-white transition-colors">Index</button>
        <button onClick={onOpenProtocol} className="hover:text-white transition-colors">Protocol</button>
        <a href="https://github.com/SzymonnSowula/synthetixlogic" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Github</a>
      </div>
    </nav>
  );
}
