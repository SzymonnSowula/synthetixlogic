import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Code, Brain } from 'lucide-react';

export default function ProtocolModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/90 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-surface border border-white/10 p-8 md:p-12 space-y-12 overflow-y-auto max-h-[90vh]"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-secondary hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <span className="text-[10px] text-secondary tracking-[0.3em] uppercase font-mono">System Protocol</span>
              <h2 className="text-4xl font-light tracking-tighter">Rationale & <span className="italic opacity-50">Architecture</span></h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-white/40">
                  <Brain className="w-4 h-4" />
                  <span className="text-[10px] font-mono uppercase tracking-widest">Model Selection</span>
                </div>
                <p className="text-sm text-secondary leading-relaxed">
                  Utilization of <span className="text-white">Groq Compound</span> ensures ultra-low latency synthesis. Unlike standard LLMs, this model is designed for agentic workflows, bridging the gap between raw compute and conceptual reasoning.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-white/40">
                  <Search className="w-4 h-4" />
                  <span className="text-[10px] font-mono uppercase tracking-widest">Web Grounding</span>
                </div>
                <p className="text-sm text-secondary leading-relaxed">
                  The <span className="text-white">Web Search</span> tool allows the system to tether abstract philosophical inquiries to real-world data, preventing hallucination in sociopolitical logic flows.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-white/40">
                  <Code className="w-4 h-4" />
                  <span className="text-[10px] font-mono uppercase tracking-widest">Computational Logic</span>
                </div>
                <p className="text-sm text-secondary leading-relaxed">
                  Integrated <span className="text-white">Code Interpreter</span> formalizes prose into mathematical equivalence. It transforms liquid thought into structured, executable logic sequences.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-white/40 border-l border-white/10 pl-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest">The Core Mission</span>
                </div>
                <p className="text-sm text-secondary italic leading-relaxed">
                  "Synthetix was built to prove that the elegance of philosophy and the rigor of mathematics are two sides of the same digital coin."
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-white/5 flex justify-between items-center text-[9px] text-white/20 font-mono tracking-widest uppercase">
              <span>Status: Documentation Complete</span>
              <span>Dev: 2026_CORE_SYSTEM</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
