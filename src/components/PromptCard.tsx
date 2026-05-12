import React from 'react';
import { motion } from 'motion/react';
import { MarketPrompt } from '../data/prompts';
import { Copy, Maximize2, ExternalLink } from 'lucide-react';

interface PromptCardProps {
  prompt: MarketPrompt;
  onClick: (prompt: MarketPrompt) => void;
}

export default function PromptCard({ prompt, onClick }: PromptCardProps) {
  const copyToClipboard = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.prompt);
    // Simple toast would be better but let's keep it minimal for now
  };

  return (
    <motion.div
      layoutId={prompt.id}
      onClick={() => onClick(prompt)}
      className="group relative bg-white rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 border border-olive/5"
      whileHover={{ y: -8 }}
    >
      <div className="aspect-[4/3] overflow-hidden bg-sand/30">
        <motion.img
          src={`https://picsum.photos/seed/${prompt.id}/800/600`}
          alt={prompt.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur shadow-sm rounded-full text-[10px] uppercase tracking-tighter font-bold text-olive">
            {prompt.category}
          </span>
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-olive/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <button className="text-warm-white flex items-center gap-2 text-sm font-medium">
            <Maximize2 size={16} />
            View Details
          </button>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-olive mb-2 leading-tight">
          {prompt.title}
        </h3>
        <p className="text-zinc-500 text-sm line-clamp-2 font-sans mb-4">
          {prompt.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-olive/10">
          <button 
            onClick={copyToClipboard}
            className="flex items-center gap-2 text-xs font-semibold text-olive/60 hover:text-olive transition-colors uppercase tracking-wider"
          >
            <Copy size={14} />
            Copy Prompt
          </button>
          
          <div className="flex gap-2">
             <div className="p-2 text-olive/40 hover:text-olive transition-colors">
               <ExternalLink size={14} />
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
