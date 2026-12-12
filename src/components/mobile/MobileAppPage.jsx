import { Suspense, lazy, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { windowComponents } from '../../utils/windowRegistry';

const LoadingFallback = () => (
  <div className="flex items-center justify-center h-full">
    <div className="w-8 h-8 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
  </div>
);

function MobileAppPage({ appId, title, onBack }) {
  const Component = windowComponents[appId];

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 28, stiffness: 300 }}
      className="fixed inset-0 z-30 bg-slate-950/80 backdrop-blur-2xl flex flex-col"
    >
      <div className="flex-none flex items-center gap-3 px-4 py-3 pt-14 bg-slate-950/90 backdrop-blur-xl border-b border-white/10">
        <button
          onClick={onBack}
          className="p-2 rounded-xl bg-white/5 border border-white/10 text-cyan-400 hover:bg-white/10 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-sm font-bold text-white font-mono">{title}</h2>
      </div>
      <div className="flex-1 overflow-auto">
        <Suspense fallback={<LoadingFallback />}>
          {Component && <Component />}
        </Suspense>
      </div>
    </motion.div>
  );
}

export default memo(MobileAppPage);
