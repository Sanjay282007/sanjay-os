import { motion } from 'framer-motion';
import { memo } from 'react';
import { projects } from '../data/portfolio';

function ProjectsWindow() {
  return (
    <div className="p-4 space-y-3">
      {projects.map((proj, i) => (
        <motion.div
          key={proj.title}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-4 rounded-lg border border-cyan-400/20 bg-gradient-to-br from-slate-900/40 to-black/40 hover:border-cyan-400/40 transition-all group cursor-default"
        >
          <div className="flex items-start gap-3">
            <div className="text-2xl">{proj.icon}</div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-bold text-sm group-hover:text-cyan-400 transition-colors">{proj.title}</h3>
              <p className="text-cyan-400/70 text-xs mt-0.5">{proj.category}</p>
              <p className="text-slate-400 text-xs mt-1 leading-relaxed">{proj.description}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {proj.tech.map((t) => (
                  <span key={t} className="px-1.5 py-0.5 rounded text-[10px] bg-white/4 text-slate-300 border border-white/8">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default memo(ProjectsWindow);
