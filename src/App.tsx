import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import { Search } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen pb-32">
      <Header />
      
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </main>
      
      <footer className="border-t border-olive/10 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-olive rounded-full text-warm-white shadow-sm">
              <Search size={18} />
            </div>
            <span className="font-serif text-2xl font-bold text-olive">Bazaar</span>
          </div>
          
          <div className="text-sm text-zinc-400 font-medium tracking-wide">
            DESIGNED FOR THE GLOBAL MARKETPLACE © 2026
          </div>
          
          <div className="flex gap-6">
            {['Twitter', 'Instagram', 'Dribbble'].map(social => (
              <a key={social} href="#" className="text-zinc-400 hover:text-olive transition-colors text-xs font-bold uppercase tracking-widest">{social}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
