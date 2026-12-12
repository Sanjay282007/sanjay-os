import { memo } from 'react';
import { motion } from 'framer-motion';
import { Home, Layers, Bot, Mail, User } from 'lucide-react';

const tabs = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'projects', label: 'Projects', icon: Layers },
  { id: 'ai', label: 'AI Assistant', icon: Bot },
  { id: 'contact', label: 'Contact', icon: Mail },
  { id: 'profile', label: 'Profile', icon: User },
];

function MobileNavBar({ activeTab, onTabChange }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-safe">
      <div className="mx-auto max-w-lg mb-4 flex items-center justify-around px-2 py-2 bg-slate-950/80 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <motion.button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              whileTap={{ scale: 0.9 }}
              className="relative flex flex-col items-center gap-0.5 px-3 py-1.5 min-w-[56px]"
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-indicator"
                  className="absolute inset-0 rounded-xl bg-cyan-500/10 border border-cyan-400/20"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Icon
                size={20}
                className={`relative z-10 transition-colors ${isActive ? 'text-cyan-400' : 'text-slate-500'}`}
              />
              <span
                className={`relative z-10 text-[9px] font-medium transition-colors ${
                  isActive ? 'text-cyan-400' : 'text-slate-500'
                }`}
              >
                {tab.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}

export default memo(MobileNavBar);
