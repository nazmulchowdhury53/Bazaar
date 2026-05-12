import { motion, AnimatePresence } from 'motion/react';
import { MarketPrompt } from '../data/prompts';
import { X, Copy, Quote, Sparkles } from 'lucide-react';

interface PromptDetailsProps {
  prompt: MarketPrompt | null;
  onClose: () => void;
}

export default function PromptDetails({ prompt, onClose }: PromptDetailsProps) {
  if (!prompt) return null;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(prompt.prompt);
  };

  return (
    <AnimatePresence>
      {prompt && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/40 backdrop-blur-sm"
          />
          
          <motion.div
            layoutId={prompt.id}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-warm-white w-full max-w-4xl rounded-[40px] overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-20 p-2 bg-white/20 hover:bg-white/40 text-zinc-900 rounded-full border border-white/50 backdrop-blur"
            >
              <X size={20} />
            </button>
            
            <div className="w-full md:w-1/2 aspect-square md:aspect-auto">
              <img 
                src={`https://picsum.photos/seed/${prompt.id}/1000/1500`}
                alt={prompt.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto bg-warm-white">
              <div className="mb-8">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-olive/60 mb-2 block">
                  Scene Category: {prompt.category}
                </span>
                <h2 className="text-4xl font-bold text-olive mb-4">{prompt.title}</h2>
                <p className="text-zinc-600 leading-relaxed font-sans">{prompt.description}</p>
              </div>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-olive mb-3">
                    <Sparkles size={18} />
                    <h3 className="font-bold text-lg">Visual Prompt</h3>
                  </div>
                  <div className="relative group">
                    <div className="p-6 bg-sand/30 rounded-3xl border border-olive/10 font-serif italic text-lg leading-relaxed text-zinc-800">
                      <Quote className="absolute -top-3 -left-2 text-olive/20" size={40} />
                      {prompt.prompt}
                    </div>
                    
                    <button 
                      onClick={copyToClipboard}
                      className="mt-4 w-full py-4 bg-olive text-warm-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-olive/90 transition-all"
                    >
                      <Copy size={18} />
                      Copy to Clipboard
                    </button>
                  </div>
                </div>
                
                <div className="pt-6 border-t border-olive/10">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-olive/40 mb-4">Technical Details</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white rounded-2xl border border-olive/5">
                      <p className="text-[10px] uppercase font-bold text-zinc-400 mb-1">Style</p>
                      <p className="text-sm font-semibold">{prompt.category}</p>
                    </div>
                    <div className="p-4 bg-white rounded-2xl border border-olive/5">
                      <p className="text-[10px] uppercase font-bold text-zinc-400 mb-1">Resolution</p>
                      <p className="text-sm font-semibold">Ultra HD / 8K</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
