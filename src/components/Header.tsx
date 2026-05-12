import { motion } from 'motion/react';
import { ShoppingBasket, User as UserIcon, LogOut } from 'lucide-react';
import { useAuth } from './AuthProvider';
import { auth } from '../lib/firebase';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const { user } = useAuth();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleLogout = () => {
    auth.signOut();
  };

  const navItems = isHome 
    ? ['Generator', 'Explore', 'Gallery', 'About']
    : [];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-warm-white/80 backdrop-blur-md border-b border-olive/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="p-2 bg-olive rounded-full text-warm-white">
              <ShoppingBasket size={24} />
            </div>
            <span className="font-serif text-2xl font-semibold tracking-tight text-olive">Bazaar</span>
          </motion.div>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium uppercase tracking-widest text-zinc-600 hover:text-olive transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>
        
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-olive/10 shadow-sm">
                <div className="w-6 h-6 rounded-full overflow-hidden bg-olive/10">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || 'User'} className="w-full h-full object-cover" />
                  ) : (
                    <UserIcon size={14} className="m-1 text-olive" />
                  )}
                </div>
                <span className="text-sm font-bold text-zinc-700">{user.displayName || 'Explorer'}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="p-2 text-zinc-400 hover:text-olive transition-colors"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link 
              to="/login"
              className="px-5 py-2 bg-olive text-warm-white rounded-full text-sm font-medium hover:bg-olive/90 transition-all shadow-sm"
            >
              Join the Market
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
