import { Suspense, useEffect, useState, memo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDesktop } from './hooks/useDesktop';
import { useBreakpoint } from './hooks/useMediaQuery';
import TopBar from './components/TopBar';
import Dock from './components/Dock';
import DesktopHome from './components/DesktopHome';
import DesktopWindow from './components/DesktopWindow';
import AIAssistantWidget from './components/AIAssistantWidget';
import MobileOS from './components/mobile/MobileOS';
import { windowComponents } from './utils/windowRegistry';
import IDCardWindow from './windows/IDCardWindow';
import wallpaper from './assets/wallpaper.jpg';

const WindowLoader = () => (
  <div className="flex items-center justify-center h-full">
    <div className="w-6 h-6 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
  </div>
);

function App() {
  const { windows, clearAllWindows } = useDesktop();
  const { isMobile, isTablet } = useBreakpoint();
  const [time, setTime] = useState(
    new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
  );
  const [isLaunched, setIsLaunched] = useState(false);
  const [isIDCardOpen, setIsIDCardOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (isMobile) {
    return (
      <MobileOS
        time={time}
        isLaunched={isLaunched}
        onLaunch={() => setIsLaunched(true)}
        onLogout={() => {
          clearAllWindows();
          setIsIDCardOpen(false);
          setIsLaunched(false);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="fixed inset-0 -z-50">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-900/30 to-black" />
        <div className="absolute inset-0 dot-bg opacity-5" />
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${wallpaper}")`, filter: 'brightness(0.65)' }}
        />
      </div>

      <TopBar
        time={time}
        compact={isTablet}
        onOpenIDCard={() => setIsIDCardOpen(true)}
        onLogout={() => {
          clearAllWindows();
          setIsIDCardOpen(false);
          setIsLaunched(false);
        }}
      />
      <DesktopHome isLaunched={isLaunched} onLaunch={() => setIsLaunched(true)} compact={isTablet} />

      <AnimatePresence>
        {isLaunched &&
          windows.map((w) => {
            const Component = windowComponents[w.app];
            if (!Component) return null;

            return (
              <DesktopWindow key={w.id} window={w}>
                <Suspense fallback={<WindowLoader />}>
                  <Component />
                </Suspense>
              </DesktopWindow>
            );
          })}
      </AnimatePresence>

      {isLaunched && (
        <>
          <Dock compact={isTablet} />
          <AIAssistantWidget />
        </>
      )}

      {isLaunched && isIDCardOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center pointer-events-none"
        >
          <motion.div
            drag
            dragMomentum={false}
            dragElastic={0.08}
            initial={{ opacity: 0, scale: 0.82, y: 30 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -10, 0],
              rotateZ: [-1, 1, -1],
            }}
            transition={{
              opacity: { duration: 0.25 },
              scale: { type: 'spring', stiffness: 220, damping: 18 },
              y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
              rotateZ: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
            }}
            whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
            className="relative pointer-events-auto cursor-grab select-none drop-shadow-[0_35px_55px_rgba(0,0,0,0.65)]"
            style={{ touchAction: 'none' }}
          >
            <div className="absolute inset-8 -z-10 rounded-full bg-cyan-400/10 blur-3xl" />
            <button
              type="button"
              onClick={() => setIsIDCardOpen(false)}
              aria-label="Close ID card"
              className="absolute -right-2 -top-2 z-50 grid h-7 w-7 place-items-center rounded-full border border-white/20 bg-slate-950 text-slate-300 shadow-lg hover:bg-red-500 hover:text-white transition-colors"
            >
              ×
            </button>
            <IDCardWindow />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default memo(App);
