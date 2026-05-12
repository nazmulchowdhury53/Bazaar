import { useState } from 'react';
import Hero from './Hero';
import AIPromptGenerator from './AIPromptGenerator';
import PromptCard from './PromptCard';
import PromptDetails from './PromptDetails';
import { MARKET_PROMPTS, MarketPrompt } from '../data/prompts';
import { motion } from 'motion/react';
import { Search, Filter } from 'lucide-react';

export default function LandingPage() {
  const [selectedPrompt, setSelectedPrompt] = useState<MarketPrompt | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...new Set(MARKET_PROMPTS.map(p => p.category))];

  const filteredPrompts = MARKET_PROMPTS.filter(prompt => {
    const matchesSearch = prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         prompt.prompt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || prompt.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Hero />
      
      <div id="generator" className="bg-sand/10 border-y border-olive/5">
        <AIPromptGenerator />
      </div>
      
      <section id="explore" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <h2 className="text-5xl font-bold text-olive mb-4">The Collection</h2>
            <p className="text-zinc-500 max-w-md font-sans">
              Browse our curated selection of high-fidelity scene prompts. Perfect for conceptualizing agricultural life.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input 
                type="text" 
                placeholder="Search prompts..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-6 py-4 bg-white border border-olive/10 rounded-full w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-olive/20 transition-all font-sans text-sm"
              />
            </div>
            
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
              <div className="p-2 bg-olive/5 rounded-full text-olive">
                <Filter size={18} />
              </div>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
                    activeCategory === category 
                      ? 'bg-olive text-warm-white shadow-lg shadow-olive/20' 
                      : 'bg-white text-zinc-500 hover:bg-zinc-50 border border-olive/5'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrompts.map((prompt, index) => (
            <motion.div
              key={prompt.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <PromptCard 
                prompt={prompt} 
                onClick={setSelectedPrompt} 
              />
            </motion.div>
          ))}
        </div>
        
        {filteredPrompts.length === 0 && (
          <div className="text-center py-40">
            <div className="inline-flex p-6 bg-sand/30 rounded-full text-olive mb-6">
              <Search size={48} />
            </div>
            <h3 className="text-2xl font-bold text-olive mb-2">No prompts found</h3>
            <p className="text-zinc-500 font-sans">Try adjusting your search or category filters.</p>
          </div>
        )}
      </section>
      
      <PromptDetails 
        prompt={selectedPrompt} 
        onClose={() => setSelectedPrompt(null)} 
      />
    </>
  );
}
