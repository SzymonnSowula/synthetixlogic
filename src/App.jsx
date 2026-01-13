import React, { useState } from 'react';
import Header from './components/Header';
import LogicInput from './components/LogicInput';
import ResultPanel from './components/ResultPanel';
import ProtocolModal from './components/ProtocolModal';

import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true // Required for client-side SDK usage in Vite
});

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [protocolOpen, setProtocolOpen] = useState(false);

  const handleSynthesize = async (userInput) => {
    if (!import.meta.env.VITE_GROQ_API_KEY) {
      alert("Missing VITE_GROQ_API_KEY in .env file");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const chatCompletion = await groq.chat.completions.create({
        "messages": [
          {
            "role": "system",
            "content": "You are a technical logic analyzer. analyze input and return ONLY a raw JSON object. NO MARKDOWN, NO EXPLANATIONS. Schema: { 'philosophical': string, 'mathFormula': string }. Keep responses minimalist and technical."
          },
          {
            "role": "user",
            "content": userInput
          }
        ],
        "model": "groq/compound",
        "temperature": 0.1, // Lower temperature for more consistent formatting
        "max_completion_tokens": 1024,
        "compound_custom": {
          "tools": {
            "enabled_tools": ["web_search", "code_interpreter"]
          }
        }
      });

      let content = chatCompletion.choices[0]?.message?.content || "";
      
      // CLEANER: Remove markdown code blocks if present
      content = content.replace(/```json/g, '').replace(/```/g, '').trim();

      try {
        const parsed = JSON.parse(content);
        setResult(parsed);
      } catch (e) {
        // Advanced cleaning: extract first { and last }
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          try {
            setResult(JSON.parse(jsonMatch[0]));
          } catch (innerE) {
            setResult({
              philosophical: content,
              mathFormula: "SYNTAX_ERR: PARTIAL_RECOVERY_FAILED"
            });
          }
        } else {
          setResult({
            philosophical: content,
            mathFormula: "SYNTAX_ERR: NO_JSON_DETECTED"
          });
        }
      }
    } catch (error) {
      console.error("Groq API Error:", error);
      setResult({
        philosophical: "Connection error. Ensure VITE_GROQ_API_KEY is valid and Compound model is accessible.",
        mathFormula: "STATUS: 500"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background selection:bg-white selection:text-black">
      <Header onOpenProtocol={() => setProtocolOpen(true)} />
      
      <main className="pt-48 pb-32 px-12">
        <LogicInput onSynthesize={handleSynthesize} />
        <ResultPanel isLoading={loading} result={result} />
      </main>

      <ProtocolModal isOpen={protocolOpen} onClose={() => setProtocolOpen(false)} />

      <footer className="px-12 py-12 flex justify-between border-t border-white/5 font-mono text-[9px] text-secondary tracking-widest uppercase">
        <span>Restricted Access v1.0.4</span>
        <div className="flex gap-8">
          <span>LAT: 52.2297</span>
          <span>LNG: 21.0122</span>
          <span>© 2026 LOGIC_SYST</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
