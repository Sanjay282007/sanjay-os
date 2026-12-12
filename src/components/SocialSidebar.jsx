import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Github, Linkedin, Share2, X, MessageCircle } from 'lucide-react';
import { useState, useEffect, memo } from 'react';
import { contact, profile } from '../data/portfolio';



function SocialSidebar({ startBootSequence, openWindow }) {
  const socialLinks = [
  {
    id: 'resume',
    icon: FileText,
    label: 'Resume',
    href: profile.resumeUrl,
    color: 'text-slate-200'
  },
  {
    id: 'github',
    icon: Github,
    label: 'GitHub',
    href: contact.github,
    color: 'text-white'
  },
  {
    id: 'linkedin',
    icon: Linkedin,
    label: 'LinkedIn',
    href: contact.linkedin,
    color: 'text-[#0077b5]'
  },
  {
    id: 'whatsapp',
    icon: MessageCircle,
    label: 'WhatsApp',
    href: contact.whatsapp,
    color: 'text-emerald-400'
  }
];

  
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <AnimatePresence>
      {isMobile ? (
        <motion.div
          className="fixed bottom-24 right-4 z-50 flex flex-col-reverse items-end gap-3"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.5 }}
        >
          <motion.button
            onClick={() => setIsMobileExpanded(!isMobileExpanded)}
            className="w-11 h-11 rounded-full bg-cyan-600 text-white flex items-center justify-center shadow-lg hover:bg-cyan-500 transition-colors active:scale-95"
            aria-label={isMobileExpanded ? 'Close social links' : 'Open social links'}
            whileTap={{ scale: 0.9 }}
          >
            {isMobileExpanded ? <X size={20} /> : <Share2 size={20} />}
          </motion.button>

          <AnimatePresence>
            {isMobileExpanded && (
              <motion.div
                className="flex flex-col gap-2.5 p-2.5 bg-slate-900/90 backdrop-blur-xl rounded-xl border border-white/15 shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
              >
                
                {socialLinks.map((link) =>
                link.onClick ? (
                  <motion.button
                    key={link.id}
                    onClick={link.onClick}
                    className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center hover:bg-cyan-500/20 hover:border-cyan-400/40 transition-colors active:scale-95"
                    aria-label={link.label}  
                    whileTap={{ scale: 0.9 }}
                    >
                    <link.icon size={20} className={link.color} strokeWidth={2} />
                  </motion.button>
                ) : (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center hover:bg-cyan-500/20 hover:border-cyan-400/40 transition-colors active:scale-95"
                    aria-label={link.label}
                    whileTap={{ scale: 0.9 }}
                    >
                    <link.icon size={20} className={link.color} strokeWidth={2} />
                  </motion.a>
                )
                                )}

              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div
          className="fixed right-4 sm:right-6 top-24 sm:top-28 z-50 flex flex-col gap-2 p-2 bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/15 shadow-[0_0_30px_rgba(0,0,0,0.4)]"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 100, damping: 10, delay: 0.5 }}
        >
          
{socialLinks.map((link) =>
  link.onClick ? (
    <motion.button
      key={link.id}
      onClick={link.onClick}
      className="flex flex-col items-center justify-center gap-1 w-14 py-2.5 rounded-xl bg-white/10 border border-white/15 hover:bg-cyan-500/15 hover:border-cyan-400/40 transition-all group"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={link.label}
      title={link.label}
    >
      <link.icon
        size={22}
        className={`${link.color} flex-shrink-0 drop-shadow-sm`}
        strokeWidth={2}
      />
      <span className="text-[9px] font-medium text-slate-400 group-hover:text-cyan-400">
        {link.label}
      </span>
    </motion.button>
  ) : (
    <motion.a
      key={link.id}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center justify-center gap-1 w-14 py-2.5 rounded-xl bg-white/10 border border-white/15 hover:bg-cyan-500/15 hover:border-cyan-400/40 transition-all group"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={link.label}
      title={link.label}
    >
      <link.icon
        size={22}
        className={`${link.color} flex-shrink-0 drop-shadow-sm`}
        strokeWidth={2}
      />
      <span className="text-[9px] font-medium text-slate-400 group-hover:text-cyan-400">
        {link.label}
      </span>
    </motion.a>
  )
)}

        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default memo(SocialSidebar);
