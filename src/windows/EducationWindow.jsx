import { motion } from 'framer-motion';
import { memo } from 'react';
import { education } from '../data/portfolio';

function EducationWindow() {
  return (
    <div className="p-4 space-y-3">
      {education.map((edu, i) => (
        <motion.div
          key={`${edu.degree}-${i}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-4 rounded-lg border border-cyan-400/20 bg-gradient-to-br from-slate-900/40 to-black/40 hover:border-cyan-400/40 transition-all"
        >
          <div className="flex items-start gap-3 mb-2">
            <div className="text-xl">{edu.icon}</div>
            <div className="flex-1">
              <h3 className="text-white font-bold text-sm">{edu.degree}</h3>
              <p className="text-cyan-400 text-xs mt-0.5">{edu.institution}</p>
              <div className="flex gap-2 mt-1">
                <span className="text-slate-500 text-xs">{edu.period}</span>
                <span className="text-slate-600">•</span>
                <span className="text-emerald-400 text-xs font-mono">{edu.score}</span>
              </div>
            </div>
          </div>
          <div className="ml-10">
            <div className="flex flex-wrap gap-1">
              {edu.highlights.map((h) => (
                <span key={h} className="px-1.5 py-0.5 rounded text-[10px] bg-white/4 text-slate-300 border border-white/8">
                  {h}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default memo(EducationWindow);
