import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useDesktop } from '../hooks/useDesktop';
import { useState, memo } from 'react';
import { FileDown, Bot } from 'lucide-react';
import SocialSidebar from './SocialSidebar';
import { profile } from '../data/portfolio';

const bootMessages = [
  'Initializing SANJAY OS...',
  'Loading Portfolio Modules...',
  'Loading Projects...',
  'Loading Experience...',
  'Entering Desktop Environment...',
];

const icons = [
  { id: 'About', label: 'About.exe', icon: '👤' },
  { id: 'Skills', label: 'Skills.exe', icon: '🛠️' },
  { id: 'Projects', label: 'Projects.exe', icon: '💻' },
  { id: 'Experience', label: 'Experience.exe', icon: '💼' },
  { id: 'Education', label: 'Education.exe', icon: '🎓' },
  { id: 'Certificates', label: 'Certificates.exe', icon: '📜' },
  { id: 'Achievements', label: 'Achievements.exe', icon: '🏆' },
  { id: 'Contact', label: 'Contact.exe', icon: '✉️' },
  { id: 'Resume', label: 'Resume.pdf', icon: '📑' },
];

function DesktopHome({ isLaunched, onLaunch, compact = false }) {
  const { openWindow } = useDesktop();
  const [isBooting, setIsBooting] = useState(false);
  const [bootMessage, setBootMessage] = useState('');

  // Interactive mouse tilt logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 25 });
  const tiltX = useTransform(springY, [-400, 400], [8, -8]);
  const tiltY = useTransform(springX, [-400, 400], [-8, 8]);

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX - window.innerWidth / 2);
    mouseY.set(e.clientY - window.innerHeight / 2);
  };

  const startBootSequence = (onComplete) => {
    setIsBooting(true);
    let messageIndex = 0;
    const interval = setInterval(() => {
      if (messageIndex < bootMessages.length) {
        setBootMessage(bootMessages[messageIndex]);
        messageIndex++;
      } else {
        clearInterval(interval);
        setIsBooting(false);
        onLaunch();
        if (onComplete) onComplete();
      }
    }, 400);
  };

  const handleLaunchOS = () => startBootSequence();

  return (
    <div className={`fixed inset-0 isolate bg-slate-950 pt-0 pb-0 overflow-hidden ${isLaunched ? 'z-10' : 'z-[60]'} font-sans selection:bg-cyan-500/30`}>
      <div className="absolute inset-0 z-0 pointer-events-none">
  {/* Wallpaper Image */}
  <div 
    className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
    style={{
      backgroundImage: 'url("https://mcdn.wallpapersafari.com/medium/35/88/qK2lXs.jpg")',
      filter: 'brightness(0.65)'
    }} 
  />
  {/* Light tint so desktop icons and text remain readable */}
  <div className="absolute inset-0 bg-slate-950/25" />

  {/* Ambient glows & scanning effect */}
  <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
  <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl" />
  <motion.div 
    initial={{ top: "-10%" }} 
    animate={{ top: "110%" }} 
    transition={{ duration: 10, repeat: Infinity, ease: "linear" }} 
    className="absolute w-full h-[1px] bg-cyan-500/10 blur-[1px] z-10 pointer-events-none" 
  />
  {[...Array(20)].map((_, i) => (
    <motion.div 
      key={i} 
      className="absolute w-1 h-1 bg-cyan-400/60 rounded-full" 
      style={{ left: `${(i * 17 + 7) % 100}%`, top: `${(i * 23 + 11) % 100}%` }} 
      animate={{ opacity: [0.3, 1, 0.3] }} 
      transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: (i % 5) * 0.2 }} 
    />
  ))}
</div>

      <AnimatePresence mode="wait">
        {isBooting && (
          <motion.div
            key="booting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center z-[100] bg-black/90 backdrop-blur-lg text-cyan-400 text-lg font-mono"
          >
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'easeOut' }}>
              {bootMessage}
            </motion.span>
          </motion.div>
        )}

        {!isLaunched && !isBooting ? (
          <motion.div
            key="landing"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center overflow-y-auto bg-slate-950/40"
          >
            <motion.div 
              style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d', perspective: 1000 }}
              className="relative w-full max-w-4xl px-6 flex flex-col items-center text-center pt-10 z-10 min-h-[85vh] justify-center gap-6"
            >
              <div className="absolute -top-32 w-[500px] h-[500px] rounded-full border border-cyan-500/15 animate-[spin_60s_linear_infinite] pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-cyan-400 rounded-full blur-[2px] shadow-[0_0_15px_#22d3ee]" />
              </div>

              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} style={{ transform: 'translateZ(30px)' }}>
                <h2 className="text-cyan-500 font-mono tracking-[0.4em] text-xs mb-4 uppercase drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">System Initializing...</h2>
                <h1 className="text-4xl sm:text-6xl font-black text-white mb-4 tracking-tighter">
                  Hi, I'm <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Sanjay <br /> Theretipally</span>
                </h1>
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {['AI/ML Engineer', 'Software Engineer', 'Full Stack Developer', 'Agentic AI Builder'].map((role) => (
                    <span key={role} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-medium backdrop-blur-md hover:bg-cyan-500/10 hover:border-cyan-500/30 transition-colors cursor-default">
                      {role}
                    </span>
                  ))}
                </div>

                {/* Current Mission Section */}
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ delay: 0.4 }}
                  className="inline-flex items-center gap-3 px-4 py-2 bg-cyan-500/5 border border-cyan-500/20 rounded-lg mb-8 group hover:bg-cyan-500/10 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-cyan-400 font-mono text-[10px] uppercase tracking-[0.2em] font-bold">💻Current Mission:</span>
                  <span className="text-slate-400 text-xs italic">Building skills, creating impactful projects, and pursuing software engineering opportunities.</span>
                </motion.div>

                <p className="text-base text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                  Building intelligent software solutions, AI-powered applications, and automation systems that solve real-world problems.
                </p>
              </motion.div>

              {/* Statistics Section */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12 w-full max-w-4xl" style={{ transform: 'translateZ(20px)' }}>
                {[
                  { label: 'DSA', value: '100+' },
                  { label: 'Tech Stack', value: '20+' },
                  { label: 'Certs', value: '10+' },
                  { label: 'Internships', value: '3' },
                  { label: 'Projects', value: '5+' },
                  { label: 'Hackathons', value: '2+' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + (i * 0.05) }}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(34,211,238,0.08)', borderColor: 'rgba(34,211,238,0.3)' }}
                    className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md transition-all duration-300"
                  >
                    <span className="text-2xl sm:text-3xl font-black text-white tabular-nums mb-1">{stat.value}</span>
                    <span className="text-[9px] text-cyan-400 font-mono tracking-widest uppercase text-center font-bold opacity-80">{stat.label}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4" style={{ transform: 'translateZ(40px)' }}>
                <button
                  onClick={handleLaunchOS}
                  className="px-8 py-3.5 bg-cyan-500 text-slate-950 text-sm font-black rounded-lg shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_40px_rgba(34,211,238,0.5)] hover:scale-105 transition-all active:scale-95 uppercase tracking-widest"
                >
                  LAUNCH OS
                </button>
                <button
                  onClick={() => startBootSequence(() => {
                    setTimeout(() => openWindow('AIAssistant'), 150);
                  })}
                  className="px-5 py-3 bg-gradient-to-r from-cyan-500/10 to-purple-600/10 border border-cyan-400/20 text-cyan-300 text-xs font-bold rounded-lg backdrop-blur-md hover:from-cyan-500/20 hover:to-purple-600/20 transition-all flex items-center gap-2 justify-center"
                >
                  <Bot size={16} /> AI Assistant
                </button>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-white/5 border border-white/10 text-slate-300 text-xs font-bold rounded-lg backdrop-blur-md hover:bg-white/10 hover:border-cyan-400/30 hover:text-cyan-400 transition-all flex items-center gap-2 justify-center"
                >
                  <FileDown size={18} /> Resume
                </a>
              </div>
            </motion.div>
            <SocialSidebar />
          </motion.div>
        ) : (
          <motion.div key="desktop" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="absolute inset-0 z-10">
            <div className={`absolute left-4 sm:left-6 top-20 sm:top-24 bottom-16 flex flex-col flex-wrap ${compact ? 'gap-3 gap-x-8' : 'gap-4 gap-x-12'} z-20 content-start`}>
              {icons.map((icon, i) => (
                <motion.button
                  key={icon.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    if (icon.id === 'Resume') {
                      window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer');
                    } else {
                      openWindow(icon.id);
                    }
                  }}
                  className="flex flex-col items-center gap-1.5 group w-20"
                >
                  <div className="w-14 h-14 rounded-xl bg-slate-900/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-2xl group-hover:bg-cyan-500/20 group-hover:border-cyan-400/40 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300">
                    {icon.icon}
                  </div>
                  <span className="text-[11px] font-medium text-slate-300 group-hover:text-cyan-400 transition-colors text-center truncate w-full drop-shadow-md">
                    {icon.label}
                  </span>
                </motion.button>
              ))}
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none px-4">
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.6 }} className="text-center">
                <h1 className={`${compact ? 'text-4xl' : 'text-5xl sm:text-6xl'} font-black mb-2`}>
                  <span className="text-white">SANJAY</span>{' '}
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">OS</span>
                </h1>
                <p className="text-base sm:text-lg text-cyan-400 font-light mb-4">{profile.subtitle} & {profile.title}</p>
                <p className="text-xs sm:text-sm text-slate-400 mb-6">Building intelligent solutions that solve real-world problems.</p>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex items-center justify-center gap-2 text-[10px] font-mono tracking-widest uppercase">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-slate-300">SYSTEM STATUS: <span className="text-emerald-400 font-semibold">ONLINE</span></span>
                </motion.div>
              </motion.div>
            </div>
            <SocialSidebar />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default memo(DesktopHome);
