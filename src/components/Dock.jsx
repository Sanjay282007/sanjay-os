import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  User, Cpu, Layers, Briefcase, GraduationCap,
  ScrollText, Trophy, Mail, Terminal,
} from 'lucide-react';
import { useDesktop } from '../hooks/useDesktop';
import { useRef, memo } from 'react';

const apps = [
  { id: 'About', icon: User, label: 'About.exe' },
  { id: 'Skills', icon: Cpu, label: 'Skills.exe' },
  { id: 'Projects', icon: Layers, label: 'Projects.exe' },
  { id: 'Experience', icon: Briefcase, label: 'Experience.exe' },
  { id: 'Education', icon: GraduationCap, label: 'Education.exe' },
  { id: 'Certificates', icon: ScrollText, label: 'Certificates.exe' },
  { id: 'Achievements', icon: Trophy, label: 'Achievements.exe' },
  { id: 'Contact', icon: Mail, label: 'Contact.exe' },
  { id: 'Terminal', icon: Terminal, label: 'Terminal.exe' },
];

function DockIcon({ app, mouseX, isOpen, onClick, compact }) {
  const ref = useRef(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const maxScale = compact ? 1.4 : 1.6;
  const scale = useSpring(useTransform(distance, [-200, 0, 200], [1, maxScale, 1]), {
    damping: 15,
    stiffness: 200,
  });

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      style={{ scale }}
      className="relative group flex flex-col items-center p-1.5 sm:p-2"
    >
      <div className={`${compact ? 'w-10 h-10' : 'w-12 h-12'} rounded-2xl flex items-center justify-center transition-all duration-300 bg-white/5 border border-white/10 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/40 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] backdrop-blur-md relative overflow-hidden`}>
        <app.icon size={compact ? 20 : 24} className="text-slate-200 group-hover:text-white transition-colors" />
      </div>

      {isOpen && (
        <motion.div
          layoutId={`active-indicator-${app.id}`}
          className="absolute -bottom-0.5 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee]"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}

      <div className="absolute bottom-full mb-4 px-3 py-1.5 bg-slate-900/90 border border-white/10 text-white text-[10px] rounded-lg font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 pointer-events-none backdrop-blur-xl shadow-2xl">
        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent font-bold mr-1">[APP]</span>
        {app.label}
      </div>
    </motion.button>
  );
}

function Dock({ compact = false }) {
  const { openWindow, windows, focusWindow } = useDesktop();
  const mouseX = useMotionValue(Infinity);

  const handleClick = (appId) => {
    openWindow(appId);
    const existing = windows.find((w) => w.app === appId);
    if (existing) focusWindow(existing.id);
  };

  return (
    <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 flex">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 200, delay: 0.3 }}
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={`flex items-center ${compact ? 'gap-2 px-4 py-3' : 'gap-3 px-6 py-4'} bg-slate-950/40 backdrop-blur-3xl rounded-[32px] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-1 ring-white/10`}
      >
        {apps.map((app) => (
          <DockIcon
            key={app.id}
            app={app}
            mouseX={mouseX}
            isOpen={windows.some((w) => w.app === app.id && w.isOpen && !w.isMinimized)}
            onClick={() => handleClick(app.id)}
            compact={compact}
          />
        ))}
      </motion.div>
    </div>
  );
}

export default memo(Dock);
