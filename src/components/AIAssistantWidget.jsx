import { memo } from 'react';
import { motion } from 'framer-motion';
import { Bot, X } from 'lucide-react';
import { useDesktop } from '../hooks/useDesktop';

function AIAssistantWidget() {
  const { openWindow, windows } = useDesktop();
  const isOpen = windows.some((w) => w.app === 'AIAssistant' && w.isOpen && !w.isMinimized);

  if (isOpen) return null;

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => openWindow('AIAssistant')}
      className="fixed bottom-24 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500/40 to-purple-600/40 backdrop-blur-xl border border-cyan-400/30 flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.3)] hover:shadow-[0_0_40px_rgba(139,92,246,0.4)] transition-shadow group"
      aria-label="Open AI Assistant"
    >
      <Bot size={24} className="text-cyan-300 group-hover:text-white transition-colors" />
      <motion.span
        className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-slate-950"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.button>
  );
}

export function AIAssistantMiniChat({ onClose }) {
  const { openWindow } = useDesktop();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.9 }}
      className="fixed bottom-20 right-4 left-4 z-50 max-w-sm mx-auto p-4 rounded-2xl bg-slate-950/90 backdrop-blur-2xl border border-cyan-400/20 shadow-[0_0_40px_rgba(34,211,238,0.15)]"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Bot size={18} className="text-cyan-400" />
          <span className="text-sm font-bold text-white">AI Assistant</span>
        </div>
        <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
          <X size={16} />
        </button>
      </div>
      <p className="text-xs text-slate-400 mb-3">Ask me about Sanjay's portfolio, skills, and projects!</p>
      <button
        onClick={() => {
          openWindow('AIAssistant');
          onClose();
        }}
        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500/30 to-purple-500/30 border border-cyan-400/30 text-cyan-400 text-xs font-semibold hover:from-cyan-500/40 hover:to-purple-500/40 transition-all"
      >
        Open AI Assistant
      </button>
    </motion.div>
  );
}

export default memo(AIAssistantWidget);
