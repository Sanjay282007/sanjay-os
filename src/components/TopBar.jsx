import { memo } from 'react';
import { motion } from 'framer-motion';
import { Wifi, Battery, Bell, Search, Power } from 'lucide-react';
import { profile } from '../data/portfolio';
import profileImg from '../assets/profile.png';

function TopBar({ time, compact = false, onOpenIDCard, onLogout }) {
  const now = new Date();
  const dateString = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <div className="fixed top-2 sm:top-4 left-0 right-0 px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2 z-50 pointer-events-none">
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className={`pointer-events-auto flex-shrink-0 min-w-0 max-w-[320px] flex items-center gap-2 ${compact ? 'px-2 py-1' : 'px-3 py-1'} bg-slate-950/20 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-xl`}
      >
        <button
          type="button"
          onClick={onOpenIDCard}
          aria-label="Open profile ID card"
          className={`${compact ? 'w-12 h-10' : 'w-16 h-14'} rounded-3xl overflow-hidden border border-cyan-400/30 flex-shrink-0 shadow-[0_0_14px_rgba(34,211,238,0.18)] hover:border-cyan-300 transition-colors`}
        >
          <img src={profileImg} alt={profile.name} className="w-full h-full object-cover" loading="lazy" />
        </button>
        <div className="flex flex-col min-w-0 max-w-[190px]">
          <span className={`${compact ? 'text-[9px]' : 'text-[10px]'} font-black text-white leading-none tracking-tight truncate`}>
            {profile.name}
          </span>
          <span className={`${compact ? 'text-[7px]' : 'text-[8px]'} text-cyan-400/80 font-mono truncate mt-0.5`}>
            {profile.title} · {profile.subtitle}
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-1 ml-1 pl-2 border-l border-white/10">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
          <span className="text-[8px] text-emerald-400 font-mono whitespace-nowrap">ONLINE</span>
        </div>
      </motion.div>

      <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="pointer-events-auto flex-shrink-0 flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-4 px-4 py-2 bg-slate-950/20 backdrop-blur-2xl rounded-2xl border border-white/5 max-w-[220px] min-w-0">
          <div className="flex items-center gap-2 text-slate-400">
            <Search size={14} className="hover:text-white cursor-pointer transition-colors" />
            <Bell size={14} className="hover:text-white cursor-pointer transition-colors" />
          </div>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-3 text-cyan-400/90">
            <Wifi size={14} />
            <Battery size={14} />
          </div>
        </div>

        <div className="px-3 sm:px-4 py-2 bg-slate-950/20 backdrop-blur-2xl rounded-xl sm:rounded-2xl border border-white/5 sm:min-w-[120px] text-center">
          <span className="text-xs font-mono text-white font-bold">{dateString} • {time}</span>
        </div>

        <button
          type="button"
          onClick={onLogout}
          aria-label="Logout"
          title="Logout"
          className="grid h-10 w-10 place-items-center rounded-xl border border-red-400/20 bg-slate-950/30 text-red-400 backdrop-blur-xl shadow-lg hover:bg-red-500/15 hover:border-red-400/40 hover:text-red-300 transition-colors"
        >
          <Power size={17} />
        </button>
      </motion.div>
    </div>
  );
}

export default memo(TopBar);
