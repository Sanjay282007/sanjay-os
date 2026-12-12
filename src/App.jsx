import { Suspense, useEffect, useState, memo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useDesktop } from './hooks/useDesktop';
import { useBreakpoint } from './hooks/useMediaQuery';
import TopBar from './components/TopBar';
import Dock from './components/Dock';
import DesktopHome from './components/DesktopHome';
import DesktopWindow from './components/DesktopWindow';
import AIAssistantWidget from './components/AIAssistantWidget';
import MobileOS from './components/mobile/MobileOS';
import { windowComponents } from './utils/windowRegistry';

const WindowLoader = () => (
  <div className="flex items-center justify-center h-full">
    <div className="w-6 h-6 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
  </div>
);

function App() {
  const { windows } = useDesktop();
  const { isMobile, isTablet } = useBreakpoint();
  const [time, setTime] = useState(
    new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
  );
  const [isLaunched, setIsLaunched] = useState(false);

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
      />
    );
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="fixed inset-0 -z-50">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-900/30 to-black" />
        <div className="absolute inset-0 dot-bg opacity-5" />
      </div>

      <TopBar time={time} compact={isTablet} />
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
    </div>
  );
}

export default memo(App);
