import { motion } from 'framer-motion';
import { useState, memo } from 'react';
import { skillCategories } from '../data/portfolio';

function SkillsWindow() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="p-5 space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {skillCategories.map((cat, i) => (
          <motion.button
            key={cat.name}
            onClick={() => setActiveTab(i)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap transition-all ${
              activeTab === i
                ? `bg-gradient-to-r ${cat.color} text-white shadow-lg`
                : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            {cat.name}
          </motion.button>
        ))}
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 gap-2"
      >
        {skillCategories[activeTab].skills.map((skill, i) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="p-3 rounded-lg bg-gradient-to-br from-white/6 to-white/3 border border-white/10 hover:border-cyan-400/30 transition-all group cursor-default"
          >
            <p className="text-white text-sm font-medium group-hover:text-cyan-400 transition-colors">{skill}</p>
            <div className="w-full h-1 bg-white/10 rounded-full mt-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '85%' }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.05 }}
                className={`h-full rounded-full bg-gradient-to-r ${skillCategories[activeTab].color}`}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-4 rounded-lg bg-white/4 border border-white/8 mt-4"
      >
        <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">All Technologies</p>
        <div className="flex flex-wrap gap-1.5">
          {skillCategories.flatMap((cat) => cat.skills).map((skill) => (
            <span
              key={skill}
              className="px-2 py-0.5 rounded text-xs bg-white/4 text-slate-300 border border-white/8 hover:text-cyan-400 hover:border-cyan-400/30 transition-all"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default memo(SkillsWindow);
