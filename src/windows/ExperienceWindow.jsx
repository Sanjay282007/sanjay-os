import { motion } from 'framer-motion';
import { memo } from 'react';
import { experiences } from '../data/portfolio';

function ExperienceWindow() {
  return (
    <div className="p-4 space-y-3">
      {experiences.map((exp, i) => (
        <motion.div
          key={`${exp.role}-${i}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.12 }}
          className="p-4 rounded-lg border border-cyan-400/20 bg-gradient-to-br from-slate-900/40 to-black/40 hover:border-cyan-400/40 transition-all"
        >
          <div className="flex items-start gap-3 mb-2">
            <div className="text-xl">{exp.icon}</div>
            <div className="flex-1">
              <h3 className="text-white font-bold text-sm">{exp.role}</h3>
              <p className="text-cyan-400 text-xs">{exp.company}</p>
              <p className="text-slate-500 text-xs mt-0.5">{exp.period}</p>
            </div>
          </div>
          <div className="ml-10 space-y-1">
            {exp.duties.map((duty) => (
              <div key={duty} className="flex items-start gap-2 text-xs text-slate-300">
                <span className="text-cyan-400/60 mt-0.5">▪</span>
                <span>{duty}</span>
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default memo(ExperienceWindow);
