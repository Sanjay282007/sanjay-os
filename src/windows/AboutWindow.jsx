import { motion } from 'framer-motion';
import profileImg from '../assets/profile.png';
import { profile } from '../data/portfolio';
import IDCardWindow from './IDCardWindow';

export default function AboutWindow({ showPhoto = true, showIDCard = false }) {
  return (
    <div className="p-6 space-y-5">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex items-start gap-4"
      >
        {showPhoto && (
          <div className="w-32 h-32 rounded-xl bg-slate-800 border border-cyan-400/20 flex items-center justify-center flex-shrink-0 shadow-xl overflow-hidden">
            <img src={profileImg} alt={profile.name} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="flex-1">
          <h2 className="text-white font-bold text-lg">{profile.name}</h2>
          <p className="text-cyan-400 text-sm">{profile.subtitle} & {profile.title}</p>
          <p className="text-slate-400 text-xs mt-1">{profile.institution}</p>
          <div className="mt-3 p-3 rounded-lg bg-white/5 border border-white/10">
            <p className="text-slate-300 text-xs leading-relaxed">{profile.bio}</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 gap-3"
      >
        <div className="p-3 rounded-lg bg-white/4 border border-white/8">
          <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">Name</p>
          <p className="text-white text-sm font-mono">{profile.name}</p>
        </div>
        <div className="p-3 rounded-lg bg-white/4 border border-white/8">
          <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">Location</p>
          <p className="text-white text-sm font-mono">{profile.location}</p>
        </div>
        <div className="p-3 rounded-lg bg-white/4 border border-white/8">
          <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">Education</p>
          <p className="text-white text-sm font-mono">{profile.education}</p>
        </div>
        <div className="p-3 rounded-lg bg-white/4 border border-white/8">
          <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">Status</p>
          <p className="text-white text-sm font-mono">{profile.status}</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="p-4 rounded-lg bg-white/4 border border-white/8"
      >
        <h3 className="text-cyan-400 text-xs font-bold mb-3 uppercase tracking-wider">Current Focus</h3>
        <div className="flex flex-wrap gap-2">
          {profile.currentFocus.map((focus) => (
            <span key={focus} className="px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 text-[10px] font-medium">
              {focus}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-4 rounded-lg bg-gradient-to-br from-cyan-400/10 to-blue-600/10 border border-cyan-400/20"
      >
        <h3 className="text-white font-bold text-sm mb-2">What Drives Me</h3>
        <ul className="text-slate-300 text-xs space-y-1">
          {profile.drives.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="text-cyan-400 mt-0.5">→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-3 rounded-lg bg-white/4 border border-white/8"
      >
        <p className="text-slate-500 text-xs uppercase tracking-wider mb-2">Languages</p>
        <div className="flex flex-wrap gap-1.5">
          {profile.languages.map((lang) => (
            <span key={lang} className="px-2 py-0.5 rounded text-xs bg-cyan-400/10 text-cyan-400 border border-cyan-400/20">
              {lang}
            </span>
          ))}
        </div>
      </motion.div>

      {showIDCard && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex justify-center overflow-visible"
        >
          <div id="mobile-id-card">
            <IDCardWindow />
          </div>
        </motion.div>
      )}
    </div>
  );
}
