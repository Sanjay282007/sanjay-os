import { memo, useState } from 'react';
import { motion } from 'framer-motion';
import { mobileApps } from '../../data/portfolio';

function MobileHomeScreen({ onOpenApp }) {
  const quickActions = [
    { label: 'AI Assistant', app: 'AIAssistant' },
    { label: 'Projects', app: 'Projects' },
    { label: 'Contact', app: 'Contact' },
  ];

  const firstRowApps = mobileApps.slice(0, 5);
  const secondRowApps = mobileApps.slice(5, 10);

  const [pausedFirst, setPausedFirst] = useState(false);
  const [pausedSecond, setPausedSecond] = useState(false);

  const handleInteractionStart = (setPaused) => () => setPaused(true);
  const handleInteractionEnd = (setPaused) => () => setPaused(false);

  const renderScrollingRow = (apps, rowIndex) => {
    const paused = rowIndex === 0 ? pausedFirst : pausedSecond;
    const setPaused = rowIndex === 0 ? setPausedFirst : setPausedSecond;

    return (
      <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-3 shadow-[0_0_25px_rgba(13,57,90,0.18)] backdrop-blur-xl">
        <div
          onMouseEnter={handleInteractionStart(setPaused)}
          onMouseLeave={handleInteractionEnd(setPaused)}
          onTouchStart={handleInteractionStart(setPaused)}
          onTouchEnd={handleInteractionEnd(setPaused)}
          onTouchCancel={handleInteractionEnd(setPaused)}
          className={` ${paused ? 'overflow-x-auto cursor-grab no-scrollbar' : 'overflow-hidden'} touch-pan-x`}
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className={`flex items-center gap-3 min-w-[200%] auto-scroll ${paused ? 'paused' : ''}`}>
            {[...apps, ...apps].map((app, i) => (
              <button
                key={`${app.id}-${i}`}
                onClick={() => onOpenApp(app.id)}
                className="w-24 flex-shrink-0 rounded-3xl bg-slate-950/80 border border-white/10 p-3 text-center shadow-[0_0_20px_rgba(0,0,0,0.12)] transition-all hover:border-cyan-400/30"
                type="button"
              >
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/70 border border-white/10 text-2xl text-white">
                  {app.icon}
                </div>
                <span className="text-[10px] text-slate-300 leading-tight block">{app.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-hidden pb-16 px-4 pt-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="mb-4 rounded-3xl border border-white/10 bg-slate-950/70 p-4 shadow-[0_0_30px_rgba(13,57,90,0.22)] backdrop-blur-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-400 font-semibold">Mobile control</p>
            <h2 className="mt-2 text-base font-bold text-white">Tap an app to explore</h2>
            <p className="mt-2 text-[11px] text-slate-400">👋 Welcome to My Digital Space<br />Explore my journey, projects, skills, and achievements.</p>
          </div>
          <div className="w-12 h-12 rounded-3xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-400/20 flex items-center justify-center text-cyan-300 text-xl shadow-[0_0_20px_rgba(34,211,238,0.18)]">
            🚀
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {quickActions.map((action) => (
            <motion.button
              key={action.label}
              whileTap={{ scale: 0.95 }}
              className="rounded-2xl border border-white/10 bg-white/5 px-2 py-2 text-[10px] font-semibold text-white transition-all hover:border-cyan-400/30 hover:bg-cyan-500/10"
              onClick={() => onOpenApp(action.app)}
            >
              {action.label}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <div className="space-y-3">
        {renderScrollingRow(firstRowApps, 0)}
        {renderScrollingRow(secondRowApps, 1)}
      </div>
    </div>
  );
}

export default memo(MobileHomeScreen);
