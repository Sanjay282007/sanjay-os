import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Briefcase, Cpu, CalendarDays } from 'lucide-react';
import profileImg from '../assets/profile.png';
import { profile, education, skillCategories, experiences } from '../data/portfolio';

export default function IDCardWindow() {
  const [flipped, setFlipped] = useState(false);
  const primaryEducation = education[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: [0, -7, 0], scale: 1, rotateZ: [-0.5, 0.5, -0.5] }}
      transition={{
        opacity: { duration: 0.3 },
        scale: { type: 'spring', stiffness: 220, damping: 18 },
        y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
        rotateZ: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
      }}
      className="min-h-full flex flex-col items-center justify-center p-4 sm:p-6"
    >
      <div className="relative mt-12">
        {/* Compact woven lanyard and release clip */}
        <div className="absolute left-1/2 top-[-58px] z-20 h-[76px] w-10 -translate-x-1/2">
          <div className="absolute inset-x-0 top-0 h-full rounded-t-sm border-x border-cyan-100/10 bg-[linear-gradient(135deg,rgba(34,211,238,0.78)_25%,transparent_25%,transparent_50%,rgba(34,211,238,0.78)_50%,rgba(34,211,238,0.78)_75%,transparent_75%)] bg-[length:8px_8px] shadow-[0_8px_18px_rgba(0,0,0,0.35)]">
            <div className="absolute inset-y-2 left-1/2 w-px -translate-x-1/2 bg-slate-950/50" />
          </div>
          <div className="absolute bottom-[-7px] left-1/2 h-4 w-12 -translate-x-1/2 rounded-md border border-slate-700 bg-slate-900 shadow-lg">
            <div className="absolute left-1/2 top-1/2 h-1.5 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-950" />
          </div>
        </div>

        <div className="absolute left-1/2 top-[-8px] z-30 h-5 w-16 -translate-x-1/2 rounded-md border border-slate-700 bg-slate-950 shadow-[0_5px_12px_rgba(0,0,0,0.5)]">
          <div className="absolute left-1/2 top-1/2 h-2 w-10 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-slate-600 bg-slate-800" />
        </div>

        <motion.div
          className="relative h-[390px] w-[230px] cursor-pointer sm:h-[410px] sm:w-[250px]"
          style={{ perspective: 1400 }}
          onMouseEnter={() => setFlipped(true)}
          onMouseLeave={() => setFlipped(false)}
          onClick={() => setFlipped((value) => !value)}
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          aria-label="Professional ID card"
        >
          <motion.div
            className="relative h-full w-full"
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.72, type: 'spring', stiffness: 120, damping: 18 }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Front */}
            <div
              className="absolute inset-0 overflow-hidden rounded-[18px] border border-cyan-300/30 bg-slate-950/95 shadow-[0_28px_70px_rgba(0,0,0,0.72),0_12px_35px_rgba(34,211,238,0.14)] ring-1 ring-white/5"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <div className="absolute left-1/2 top-2 z-10 h-2 w-16 -translate-x-1/2 rounded-full border border-slate-700 bg-slate-950/80" />
              <div className="h-20 bg-gradient-to-r from-cyan-500/25 via-blue-600/20 to-purple-600/25 px-4 py-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-bold tracking-[0.32em] text-cyan-300">DIGITAL ID</p>
                  </div>
                  <div className="grid h-10 w-10 place-items-center rounded-full border border-cyan-400/30 bg-slate-950/70 text-lg">ST</div>
                </div>
              </div>

              <div className="relative px-6">
                <div className="absolute left-1/2 top-[10px] h-[112px] w-[112px] -translate-x-1/2 rounded-[22px] border-[4px] border-slate-950 bg-slate-900 p-1 shadow-[0_12px_35px_rgba(34,211,238,0.18)]">
                  <img src={profileImg} alt={profile.name} className="h-full w-full rounded-[21px] object-cover" />
                </div>

                <div className="pt-[132px] text-center px-1">
                  <h2 className="text-base font-black uppercase leading-tight tracking-tight text-white">
                    Sanjay<br />Theretipally
                  </h2>
                  <p className="mt-1.5 text-[10px] font-bold text-cyan-400">AI/ML ENGINEER</p>
                  <p className="mt-0.5 text-[9px] text-slate-400">SOFTWARE ENGINEER • ASPIRANT</p>

                  <div className="mt-3 grid grid-cols-2 gap-1.5 text-left">
                    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
                      <GraduationCap size={14} className="mb-2 text-cyan-400" />
                      <p className="text-[8px] uppercase tracking-widest text-slate-500">Program</p>
                      <p className="mt-1 text-[10px] font-semibold text-slate-200">B.Tech CSE (AI/ML)</p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
                      <MapPin size={14} className="mb-2 text-cyan-400" />
                      <p className="text-[8px] uppercase tracking-widest text-slate-500">Location</p>
                      <p className="mt-1 text-[10px] font-semibold text-slate-200">Telangana, India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500" />
            </div>

            {/* Back */}
            <div
              className="absolute inset-0 overflow-hidden rounded-[18px] border border-cyan-300/30 bg-slate-950/95 p-3 shadow-[0_28px_70px_rgba(0,0,0,0.72),0_12px_35px_rgba(34,211,238,0.14)] ring-1 ring-white/5"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <div className="mb-2.5 mt-1 flex min-h-[46px] items-center justify-between border-b border-white/10 pb-2">
                <div className="min-w-0">
                  <p className="whitespace-nowrap text-[9px] leading-tight font-bold tracking-[0.12em] text-cyan-400">CANDIDATE INFO</p>
                  <p className="mt-1 text-[12px] leading-tight font-bold text-white">Sanjay Theretipally</p>
                </div>
                <div className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-lg border border-cyan-400/20 bg-cyan-400/10 text-xs font-black text-cyan-300">ST</div>
              </div>

              <div className="grid gap-1.5">
                <section className="w-full rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-left">
                  <div className="mb-1 flex items-center gap-1.5 text-cyan-400">
                    <GraduationCap size={12} />
                    <h3 className="text-[8px] font-bold uppercase tracking-widest">Academic Details</h3>
                  </div>
                  <p className="text-[9px] font-semibold leading-tight text-white">{primaryEducation.degree}</p>
                  <p className="mt-0.5 text-[8px] leading-tight text-slate-400">{primaryEducation.institution}</p>
                  <div className="mt-1 flex items-center justify-between text-[8px]">
                    <span className="flex items-center gap-1 text-slate-400"><CalendarDays size={9} /> {primaryEducation.period}</span>
                    <span className="rounded-full bg-emerald-400/10 px-1.5 py-0.5 font-bold text-emerald-400">{primaryEducation.score}</span>
                  </div>
                </section>

                <section className="w-full rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-left">
                  <div className="mb-1 flex items-center gap-1.5 text-cyan-400">
                    <Cpu size={12} />
                    <h3 className="text-[8px] font-bold uppercase tracking-widest">Technical Skills</h3>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {skillCategories.slice(0, 4).flatMap((category) => category.skills.slice(0, 2)).slice(0, 8).map((skill) => (
                      <span key={skill} className="rounded border border-cyan-400/15 bg-cyan-400/[0.06] px-1.5 py-0.5 text-[8px] leading-none text-slate-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>

                <section className="w-full rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-left">
                  <div className="mb-1 flex items-center gap-1.5 text-cyan-400">
                    <Briefcase size={12} />
                    <h3 className="text-[8px] font-bold uppercase tracking-widest">Internships</h3>
                  </div>
                  <div className="space-y-0.5">
                    {experiences.map((experience) => (
                      <div key={experience.role} className="border-l border-cyan-400/30 pl-1.5">
                        <p className="text-[8px] font-semibold leading-tight text-white">{experience.role}</p>
                        <p className="text-[7px] leading-tight text-slate-500">{experience.company}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
