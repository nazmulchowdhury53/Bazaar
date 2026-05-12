import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-sand/20 rounded-bl-[200px]" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-olive/10 rounded-full text-olive text-xs font-bold uppercase tracking-widest mb-6">
            <Star size={12} fill="currentColor" />
            <span>Curated Scene Prompts</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] text-zinc-900 mb-8">
            Experience the <br />
            <span className="text-olive italic">Vibrant Soul</span> <br />
            of the Market
          </h1>
          
          <p className="text-xl text-zinc-600 max-w-lg mb-10 leading-relaxed">
            Discover a gallery of hyper-realistic prompts for generating stunning visual accounts of farmers markets across various styles and cultures.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-olive text-warm-white rounded-full font-bold flex items-center gap-2 hover:bg-olive/90 transition-all shadow-lg hover:shadow-olive/20 group">
              Explore Gallery
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 border-2 border-olive/20 text-olive rounded-full font-bold hover:bg-olive/5 transition-all">
              Learn More
            </button>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl relative z-10 border-[12px] border-white">
            <img 
              src="https://picsum.photos/seed/market/1200/1500" 
              alt="Farmers Market Hero" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-clay/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-olive/20 rounded-full blur-3xl" />
          
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-6 top-1/2 p-4 bg-white rounded-2xl shadow-xl z-20 border border-olive/5 max-w-[200px]"
          >
            <p className="text-xs font-serif italic text-olive">"The morning light catches the dew on the fresh spinach, creating a scene of pure life."</p>
            <div className="mt-2 flex gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} size={10} fill="#5A5A40" className="text-olive" />)}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
