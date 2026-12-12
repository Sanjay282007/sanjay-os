import { motion } from 'framer-motion';
import { memo } from 'react';
import { certifications, contact } from '../data/portfolio';

function CertificatesWindow() {
  return (
    <div className="p-4">
      <div className="grid grid-cols-2 gap-3">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            className="p-3 rounded-lg border border-cyan-400/20 bg-gradient-to-br from-slate-900/40 to-black/40 hover:border-cyan-400/40 transition-all text-center cursor-default group"
          >
            <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">{cert.icon}</div>
            <h4 className="text-white text-xs font-medium leading-tight group-hover:text-cyan-400 transition-colors">{cert.title}</h4>
            <p className="text-slate-500 text-[10px] mt-1">{cert.issuer}</p>
            <p className="text-slate-600 text-[10px] mt-0.5">{cert.year}</p>
            <a
              href={`${contact.linkedin}/recent-activity/all/`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block px-3 py-1 rounded bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-[9px] font-bold hover:bg-cyan-500/20 transition-all"
            >
              View Certificate
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default memo(CertificatesWindow);
