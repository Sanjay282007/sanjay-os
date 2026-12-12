import { useState, Suspense, lazy, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Power } from 'lucide-react';
import MobileHomeScreen from './MobileHomeScreen';
import MobileNavBar from './MobileNavBar';
import MobileAppPage from './MobileAppPage';
import { profile, achievements } from '../../data/portfolio';
import profileImg from '../../assets/profile.png';
import SocialSidebar from '../SocialSidebar';
import wallpaper from '../../assets/wallpaper.jpg';

const AboutWindow = lazy(() => import('../../windows/AboutWindow'));
const ProjectsWindow = lazy(() => import('../../windows/ProjectsWindow'));
const AIAssistantWindow = lazy(() => import('../../windows/AIAssistantWindow'));
const ContactWindow = lazy(() => import('../../windows/ContactWindow'));

const LoadingFallback = () => (
  <div className="flex items-center justify-center h-64">
    <div className="w-8 h-8 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
  </div>
);

const appTitles = {
  About: 'About',
  Skills: 'Skills',
  Projects: 'Projects',
  Experience: 'Experience',
  Education: 'Education',
  Certificates: 'Certificates',
  Achievements: 'Achievements',
  Contact: 'Contact',
  Resume: 'Resume',
  AIAssistant: 'AI Assistant',
  Terminal: 'Terminal',
};

function MobileStatusBar({ time, onLogout }) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 py-3 flex items-center justify-between pointer-events-none">
      <div className="bg-slate-950/40 backdrop-blur-xl px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2 pointer-events-auto shadow-lg">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-[10px] text-emerald-400 font-mono font-bold tracking-widest">ONLINE</span>
      </div>
      <div className="flex items-center gap-2 pointer-events-auto">
        <div className="bg-slate-950/40 backdrop-blur-xl px-3 py-1.5 rounded-full border border-white/10 shadow-lg">
          <span className="text-xs font-mono text-white font-bold">{time}</span>
        </div>
        <button
          type="button"
          onClick={onLogout}
          aria-label="Logout"
          title="Logout"
          className="grid h-9 w-9 place-items-center rounded-full border border-red-400/20 bg-slate-950/50 text-red-400 backdrop-blur-xl shadow-lg active:scale-95 transition-all"
        >
          <Power size={15} />
        </button>
      </div>
    </div>
  );
}

const MobileTabHeader = ({ title, onBack }) => (
  <div className="fixed top-0 left-0 right-0 z-[60] px-4 py-3 pt-14 bg-slate-950/90 backdrop-blur-xl border-b border-white/10 flex items-center gap-3">
    <button
      onClick={onBack}
      className="p-2 rounded-xl bg-white/5 border border-white/10 text-cyan-400 active:scale-95 transition-all"
    >
      <ArrowLeft size={20} />
    </button>
    <h2 className="text-sm font-bold text-white font-mono uppercase tracking-widest">{title}</h2>
  </div>
);

function MobileProfileTab({ onBack }) {
  return (
    <div className="flex-1 overflow-y-auto pb-28 px-4 pt-28 bg-slate-950/80 backdrop-blur-2xl">
      <MobileTabHeader title="About" onBack={onBack} />
      <div className="text-center mb-6">
        <button
          type="button"
          onClick={() => document.getElementById('mobile-id-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
          aria-label="Open profile ID card"
          className="w-24 h-24 mx-auto rounded-2xl overflow-hidden border-2 border-cyan-400/30 mb-4 block"
        >
          <img src={profileImg} alt={profile.name} className="w-full h-full object-cover" loading="lazy" />
        </button>
        <h1 className="text-xl font-bold text-white">{profile.name}</h1>
        <p className="text-cyan-400 text-sm">{profile.title} · {profile.subtitle}</p>
      </div>
      <Suspense fallback={<LoadingFallback />}>
        <AboutWindow showPhoto={false} showIDCard />
      </Suspense>
    </div>
  );
}

function MobileOS({ time, isLaunched, onLaunch, onLogout }) {
  const [activeTab, setActiveTab] = useState('home');
  const [openApp, setOpenApp] = useState(null);

  const handleOpenApp = (appId) => {
    if (appId === 'Projects') {
      setActiveTab('projects');
      setOpenApp(null);
    } else if (appId === 'AIAssistant') {
      setActiveTab('ai');
      setOpenApp(null);
    } else if (appId === 'Contact') {
      setActiveTab('contact');
      setOpenApp(null);
    } else if (appId === 'About') {
      setActiveTab('profile');
      setOpenApp(null);
    } else {
      setOpenApp(appId);
    }
  };

  const handleBack = () => {
    setOpenApp(null);
    setActiveTab('home');
  };

  if (!isLaunched) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-slate-950" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url("${wallpaper}")`,
              filter: 'brightness(0.65)' 
            }}
          />
          <div className="absolute inset-0 bg-slate-900/60" />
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
              className="absolute w-1 h-1 bg-cyan-400/40 rounded-full"
              style={{ left: `${(i * 17 + 7) % 100}%`, top: `${(i * 23 + 11) % 100}%` }}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: (i % 5) * 0.2 }}
            />
          ))}

          {/* Laser Circle Ring Animation */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-cyan-500/15 animate-[spin_60s_linear_infinite] pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-cyan-400 rounded-full blur-[2px] shadow-[0_0_12px_#22d3ee]" />
          </div>
        </div>

        <div className="relative z-10">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
            <h2 className="text-cyan-500 font-mono tracking-[0.4em] text-[10px] mb-4 uppercase drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">Mission Control — Active</h2>
            <h1 className="text-4xl font-black text-white mb-4 tracking-tighter leading-tight">
              Hi, I'm <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Sanjay <br /> Theretipally</span>
            </h1>
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {['Software Engineer', 'Full Stack', 'System Design', 'AI Builder'].map((role) => (
                <span key={role} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-[10px] font-medium backdrop-blur-md">
                  {role}
                </span>
              ))}
            </div>
            <p className="text-sm text-slate-400 mb-10 max-w-xs mx-auto leading-relaxed">
              Building intelligent software solutions, AI-powered applications, and automation systems that solve real-world problems.
            </p>

            {/* Professional Highlights Grid */}
            <div className="grid grid-cols-2 gap-2 mb-10 w-full max-w-sm mx-auto">
              {achievements.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.text}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md"
                  >
                    <Icon className={item.color} size={16} />
                    <span className="text-[10px] text-slate-300 font-medium text-left leading-tight">{item.text}</span>
                  </motion.div>
                );
              })}
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={onLaunch}
                className="px-10 py-4 bg-cyan-500 text-slate-950 font-black rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.4)] active:scale-95 transition-all uppercase tracking-widest text-xs"
              >
                Launch OS
              </button>
            </div>
          </motion.div>
        </div>
        <SocialSidebar />
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-slate-950" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("${wallpaper}")`,
            filter: 'brightness(0.65)' 
          }}
        />
        <div className="absolute inset-0 bg-slate-900/60" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl" />
        
        {/* Scanning Line Effect */}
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

      <MobileStatusBar time={time} onLogout={() => onLogout?.()} />

      <AnimatePresence mode="wait">
        {openApp ? (
          <MobileAppPage
            key={openApp}
            appId={openApp}
            title={appTitles[openApp] || openApp}
            onBack={handleBack}
          />
        ) : (
          <motion.div key={activeTab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {activeTab === 'home' && <MobileHomeScreen onOpenApp={handleOpenApp} />}
            {activeTab === 'profile' && <MobileProfileTab onBack={handleBack} />}
            {activeTab === 'projects' && (
              <div className="flex-1 overflow-y-auto pb-28 pt-24 bg-slate-950/80 backdrop-blur-2xl">
                <MobileTabHeader title="Projects" onBack={handleBack} />
                <Suspense fallback={<LoadingFallback />}>
                  <ProjectsWindow />
                </Suspense>
              </div>
            )}
            {activeTab === 'ai' && (
              <div className="flex-1 overflow-y-auto pb-28 pt-24 bg-slate-950/80 backdrop-blur-2xl">
                <MobileTabHeader title="AI Assistant" onBack={handleBack} />
                <Suspense fallback={<LoadingFallback />}>
                  <AIAssistantWindow />
                </Suspense>
              </div>
            )}
            {activeTab === 'contact' && (
              <div className="flex-1 overflow-y-auto pb-28 pt-24 bg-slate-950/80 backdrop-blur-2xl">
                <MobileTabHeader title="Contact" onBack={handleBack} />
                <Suspense fallback={<LoadingFallback />}>
                  <ContactWindow />
                </Suspense>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {!openApp && (
        <MobileNavBar
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setOpenApp(null);
          }}
        />
      )}

      <SocialSidebar />
    </div>
  );
}

export default memo(MobileOS);
