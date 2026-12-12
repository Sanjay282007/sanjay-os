import { motion } from 'framer-motion';
import { X, Minus, Square } from 'lucide-react';
import { useDesktop } from '../hooks/useDesktop';
import { useState, useRef, useEffect, memo } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';

function DesktopWindow({ window: w, children }) {
  const { closeWindow, minimizeWindow, focusWindow, updateWindowPosition, maximizeWindow } = useDesktop();
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const isMobile = useMediaQuery('(max-width: 767px)');
  const windowRef = useRef(null);

  const handleMouseDown = (e) => {
    if (isMobile || e.target.closest('[data-no-drag]')) return;
    focusWindow(w.id);
    setIsDragging(true);
    setDragOffset({ x: e.clientX - w.position.x, y: e.clientY - w.position.y });
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e) => {
      updateWindowPosition(w.id, {
        x: e.clientX - dragOffset.x,
        y: Math.max(48, e.clientY - dragOffset.y),
      });
    };

    const handleMouseUp = () => setIsDragging(false);

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset, w.id, updateWindowPosition]);

  if (w.isMinimized) return null;

  return (
    <motion.div
      ref={windowRef}
      initial={{ opacity: 0, scale: 0.85, y: -50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: 30, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', damping: 28, stiffness: 350 }}
      style={{
        position: 'fixed',
        left: w.position.x,
        top: w.position.y,
        width: w.size.width,
        height: w.size.height,
        zIndex: w.zIndex,
      }}
      onMouseDown={() => focusWindow(w.id)}
      className="rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10"
    >
      <div className="w-full h-full flex flex-col bg-slate-950/60 backdrop-blur-2xl ring-1 ring-white/10">
        <div
          onMouseDown={handleMouseDown}
          className="flex-none h-12 bg-white/5 border-b border-white/5 flex items-center justify-between px-4 cursor-grab active:cursor-grabbing select-none hover:bg-white/10 transition-colors"
        >
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => closeWindow(w.id)}
                className="w-3 h-3 rounded-full bg-red-500/70 hover:bg-red-500 transition-all flex items-center justify-center text-white text-[8px]"
              >
                <X size={8} />
              </button>
              <button
                onClick={() => minimizeWindow(w.id)}
                className="w-3 h-3 rounded-full bg-yellow-500/70 hover:bg-yellow-500 transition-all flex items-center justify-center text-white text-[8px]"
              >
                <Minus size={8} />
              </button>
              <button
                onClick={() => maximizeWindow(w.id)}
                className="w-3 h-3 rounded-full bg-green-500/70 hover:bg-green-500 transition-all flex items-center justify-center text-white text-[8px]"
              >
                <Square size={8} />
              </button>
            </div>
            <span className="text-xs text-slate-300 font-mono ml-2">{w.title}</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => minimizeWindow(w.id)} className="w-6 h-6 rounded hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-all">
              <Minus size={14} />
            </button>
            <button onClick={() => closeWindow(w.id)} className="w-6 h-6 rounded hover:bg-red-500/20 flex items-center justify-center text-slate-400 hover:text-red-400 transition-all">
              <X size={14} />
            </button>
          </div>
        </div>
        <div data-no-drag className="flex-1 overflow-auto scrollbar-thin scrollbar-thumb-cyan-400/20 scrollbar-track-transparent">
          {children}
        </div>
      </div>
    </motion.div>
  );
}

export default memo(DesktopWindow);
