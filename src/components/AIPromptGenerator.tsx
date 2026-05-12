import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Loader2, Wand2, Copy, Check } from 'lucide-react';
import { generateMarketPrompt, GeneratedMarketPrompt } from '../services/geminiService';

export default function AIPromptGenerator() {
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedMarketPrompt | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!description.trim()) return;
    
    setIsGenerating(true);
    try {
      const data = await generateMarketPrompt(description);
      setResult(data);
    } catch (error) {
      console.error("Generation failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-xl border border-olive/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-olive/5 rounded-full blur-3xl -mr-32 -mt-32" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-olive rounded-xl text-warm-white">
              <Sparkles size={24} />
            </div>
            <h2 className="text-3xl font-bold text-olive">Magic Generator</h2>
          </div>
          
          <p className="text-zinc-500 mb-8 max-w-2xl font-sans">
            Describe the market of your dreams. Mention the country, the weather, or a specific feeling, and our AI will craft a high-fidelity visual prompt for you.
          </p>
          
          <div className="space-y-6">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., A floating market in Thailand at sunrise with pink lotus flowers..."
              className="w-full h-32 p-6 bg-sand/20 rounded-3xl border border-olive/10 focus:outline-none focus:ring-2 focus:ring-olive/20 transition-all font-serif italic text-xl placeholder:text-zinc-300"
            />
            
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !description.trim()}
              className="w-full py-5 bg-olive text-warm-white rounded-full font-bold text-lg flex items-center justify-center gap-3 hover:bg-olive/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-olive/20"
            >
              {isGenerating ? (
                <>
                  <Loader2 size={24} className="animate-spin" />
                  Analyzing Vision...
                </>
              ) : (
                <>
                  <Wand2 size={24} />
                  Generate Magic Prompt
                </>
              )}
            </button>
          </div>
          
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-12 p-8 bg-zinc-900 rounded-[32px] text-warm-white relative"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 block mb-1">
                      AI Generated: {result.category}
                    </span>
                    <h3 className="text-2xl font-bold font-serif italic">{result.title}</h3>
                  </div>
                  <button 
                    onClick={copyResult}
                    className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"
                  >
                    {copied ? <Check size={20} className="text-green-400" /> : <Copy size={20} />}
                  </button>
                </div>
                
                <p className="text-zinc-400 text-sm mb-6 font-sans">
                  {result.description}
                </p>
                
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-lg font-serif italic leading-relaxed">
                  "{result.prompt}"
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
