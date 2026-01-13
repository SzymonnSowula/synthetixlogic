import React from 'react';

const DataBlock = ({ label, content, mono = false }) => (
  <div className="border-l border-white/5 pl-6 py-2 space-y-3">
    <span className="text-[10px] text-secondary tracking-widest uppercase font-mono">{label}</span>
    <div className={`text-sm leading-relaxed ${mono ? 'font-mono text-white/80 whitespace-pre-wrap' : 'font-light text-white/70'}`}>
      {content}
    </div>
  </div>
);

export default function ResultPanel({ result, isLoading }) {
  if (isLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto py-24">
        <div className="flex items-center gap-4">
          <div className="w-1 h-1 bg-white animate-ping" />
          <span className="text-[10px] tracking-widest uppercase opacity-30">Status: Synthesizing Vector Space...</span>
        </div>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="w-full max-w-4xl mx-auto py-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
        <DataBlock 
          label="Semantic Extraction" 
          content={result.philosophical || "System waiting for input trace..."} 
        />
        
        <DataBlock 
          label="Logical Equivalence" 
          mono 
          content={result.mathFormula || "NULL_STMT"} 
        />
        
      </div>
    </div>
  );
}
