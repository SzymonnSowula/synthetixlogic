import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const EXAMPLES = [
  "Entropy in digital communication",
  "The logic of non-Euclidean structures",
  "Deconstruct synthetic originality",
  "Relativistic time in virtual space"
];

export default function LogicInput({ onSynthesize }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSynthesize(input);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-16 py-12">
      <div className="space-y-8">
        <div className="space-y-4">
          <h1 className="text-6xl font-light tracking-tighter leading-none">
            Input <span className="italic opacity-50">Parameters</span>
          </h1>
          <p className="text-secondary text-sm max-w-sm font-mono leading-relaxed">
            Specify a logical problem or semantic query. The system will decompose it into structured facets.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <span className="text-[9px] uppercase tracking-[0.2em] text-white/20 font-bold block w-full mb-1">Select Template:</span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setInput(ex)}
              className="text-[10px] uppercase tracking-widest text-secondary hover:text-white transition-colors border-b border-transparent hover:border-white/20 pb-1 font-mono"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="relative group">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="ENTER QUERY_ "
          className="w-full h-32 bg-transparent border-b border-white/10 p-0 text-3xl font-light placeholder:text-white/5 focus:outline-none focus:border-white transition-all resize-none font-sans"
        />
        
        <button
          type="submit"
          className="mt-8 flex items-center gap-4 text-xs tracking-widest uppercase font-bold hover:gap-6 transition-all"
        >
          Compute Sequence
          <ArrowRight className="w-4 h-4 opacity-50" />
        </button>
      </form>
    </div>
  );
}
