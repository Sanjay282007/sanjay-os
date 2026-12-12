import { motion } from 'framer-motion';
import { FileText, MapPin, Phone, Mail, Linkedin, Github, FileDown, Share2 } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

const experienceItems = [
  {
    id: 'service-now',
    role: 'ServiceNow Virtual Intern — ServiceNow (SmartBridge/AICTE)',
    company: 'ServiceNow Internship',
    period: 'Apr 2026 – May 2026',
    location: 'Remote',
    details: [
      'Built ITSM workflow automations using ServiceNow Flows and Automated Test Framework (ATF).',
      'Configured reports, dashboards, and monitoring to improve service delivery visibility.',
      'Learned enterprise-grade AI assistant capabilities for IT support and incident management.'
    ]
  },
  {
    id: 'vault-web',
    role: 'Web Development Intern — Vault of Codes',
    company: 'Vault of Codes',
    period: 'Aug 2025 – Sep 2025',
    location: 'Remote',
    details: [
      'Delivered responsive web pages and optimized UI layouts for performance.',
      'Collaborated with designers and developers using GitHub workflow.',
      'Created reusable components and improved UX for project presentations.'
    ]
  },
  {
    id: 'vault-python',
    role: 'Python Programming Intern — Vault of Codes',
    company: 'Vault of Codes',
    period: 'Apr 2025 – May 2025',
    location: 'Remote',
    details: [
      'Developed Python automation scripts for data processing and reporting.',
      'Applied object-oriented design to reduce code repetition.',
      'Designed lightweight tools for debugging and analytics workflows.'
    ]
  }
];

const projectItems = [
  {
    id: 'sahayaa',
    title: 'Sahayaa — AI Wellness Platform',
    tag: 'AI & UX',
    summary: 'Privacy-first wellness assistant that supports emotional health through thoughtful interactions and secure data handling.',
    highlights: [
      'Designed a safe GenAI assistant for mental wellness flows.',
      'Implemented NLP-based intent detection and conversational helpers.',
      'Created a responsive UI with accessible interaction patterns.'
    ]
  },
  {
    id: 'connectcare',
    title: 'ConnectCare — Social Impact Platform',
    tag: 'Community',
    summary: 'A web platform connecting senior citizens, orphanages, and volunteers through meaningful social engagement features.',
    highlights: [
      'Built multi-user community workflows and volunteer coordination tools.',
      'Used Firebase for authentication, database, and real-time updates.',
      'Developed UX-first interfaces for easy use by non-technical users.'
    ]
  },
  {
    id: 'churn',
    title: 'Customer Churn Prediction System',
    tag: 'ML',
    summary: 'ML model built with Scikit-learn and TensorFlow to predict customer churn with strong accuracy on real-world datasets.',
    highlights: [
      'Prepared data pipelines and feature engineering workflows.',
      'Trained classification models and evaluated performance metrics.',
      'Built a small dashboard to visualize churn insights.'
    ]
  },
  {
    id: 'medlink',
    title: 'MedLink — Medication Reminder',
    tag: 'HealthTech',
    summary: 'Responsive medication management app with reminders, stock tracking, and expiry alerts for reliable care routines.',
    highlights: [
      'Designed reminder flows and medication tracking UX.',
      'Added stock monitoring and expiration notices for safety.',
      'Delivered a clean interface for quick daily access.'
    ]
  }
];

const educationItems = [
  { id: 'btech', degree: 'B.Tech — Computer Science (AI & ML)', school: 'Vignan Institute of Technology and Science', period: 'Expected 2027 | CGPA: 8.5' },
  { id: 'intermediate', degree: 'Intermediate (MPC)', school: 'SR Junior College', period: '2023' },
  { id: 'ssc', degree: 'SSC', school: 'Bhashyam High School', period: '2021' }
];

const skillCategories = [
  { cat: 'Programming', level: 92 },
  { cat: 'Web Development', level: 88 },
  { cat: 'AI & ML', level: 85 },
  { cat: 'Tools', level: 80 },
  { cat: 'Core CS', level: 86 }
];

const certifications = [
  'IBM — Python for Data Science',
  'NPTEL — Programming, DSA Using Python',
  'OpenAI Academy × NxtWave — Buildathon',
  'Infosys Springboard — ML Fundamentals',
  'TASK — Frontend Dev (HTML/CSS)'
];

export default function ResumeWindow() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-black text-slate-100 selection:bg-cyan-500/30 custom-scrollbar"
    >
      <div className="mx-auto max-w-[820px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="mb-6 rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_80px_rgba(15,23,42,0.45)] backdrop-blur-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.4em] text-cyan-400">Resume</p>
              <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Theretipally Sanjay</h1>
              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                AI & ML focused software developer building performant web applications, automation pipelines, and thoughtful user experiences.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 sm:justify-end">
              <a
                href="https://docs.google.com/document/d/1-yFKuJIk66K1lBoAacsxkj4Nb53lH_i2/edit?usp=sharing&ouid=118041306174064583213&rtpof=true&sd=true"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-4 py-2 text-xs font-semibold uppercase text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-400"
              >
                <FileDown size={16} /> Word Resume
              </a>
              <a
                href="https://drive.google.com/file/d/1c39LIZ42s9gNx_ilX8TIkKFKHAsW18uL/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                <FileText size={16} /> PDF Resume
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <section className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-sm transition hover:-translate-y-1 hover:bg-white/10">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Degree</p>
                <p className="mt-3 text-lg font-semibold text-white">B.Tech CSE</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-sm transition hover:-translate-y-1 hover:bg-white/10">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Projects</p>
                <p className="mt-3 text-lg font-semibold text-white">3+ Completed</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-sm transition hover:-translate-y-1 hover:bg-white/10">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Certifications</p>
                <p className="mt-3 text-lg font-semibold text-white">5+ Earned</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-sm transition hover:-translate-y-1 hover:bg-white/10">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Mindset</p>
                <p className="mt-3 text-lg font-semibold text-white">Continuous Learner</p>
              </div>
            </section>

            <section className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_25px_60px_-30px_rgba(15,23,42,0.8)]">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">About me</h2>
                  <p className="mt-2 text-sm text-slate-400 sm:text-base">
                    I build practical software with AI, web, and automation foundations. My work blends modern front-end design with data-driven backend systems.
                  </p>
                </div>
                <div className="rounded-3xl bg-cyan-500/10 px-3 py-2 text-xs uppercase tracking-[0.24em] text-cyan-100">Portfolio</div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <h3 className="text-sm font-semibold text-white">Education</h3>
                  <p className="mt-2 text-sm text-slate-300">B.Tech CSE, AI & ML specialization</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <h3 className="text-sm font-semibold text-white">Focus</h3>
                  <p className="mt-2 text-sm text-slate-300">Web apps, machine learning, automation</p>
                </div>
              </div>
            </section>

            <section className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_25px_60px_-30px_rgba(15,23,42,0.8)]">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">Experience</h2>
                  <p className="mt-2 text-sm text-slate-400">Internships and hands-on development work.</p>
                </div>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">Recent</span>
              </div>
              <div className="space-y-4">
                {experienceItems.map((item) => (
                  <div key={item.id} className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-cyan-400/30">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold text-white">{item.role}</p>
                        <p className="mt-1 text-xs text-slate-400">{item.company}</p>
                      </div>
                      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{item.period}</p>
                    </div>
                    <ul className="mt-4 space-y-2 text-sm text-slate-300">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_25px_60px_-30px_rgba(15,23,42,0.8)]">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">Projects</h2>
                  <p className="mt-2 text-sm text-slate-400">Selected project briefs from recent builds.</p>
                </div>
                <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-200">Featured</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {projectItems.slice(0, 3).map((project) => (
                  <article key={project.id} className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/10">
                    <div className="mb-4 h-32 rounded-3xl bg-gradient-to-br from-cyan-500/10 via-transparent to-slate-900" />
                    <p className="text-sm font-semibold text-white">{project.title}</p>
                    <p className="mt-2 text-sm text-slate-300 leading-6">{project.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-300">{project.tag}</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_25px_60px_-30px_rgba(15,23,42,0.8)]">
              <h2 className="text-lg font-semibold text-white">Contact</h2>
              <div className="mt-5 space-y-4 text-sm text-slate-300">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-3 text-slate-200">
                    <MapPin size={16} className="text-cyan-400" />
                    <span>Hyderabad, India</span>
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-3 text-slate-200">
                    <Phone size={16} className="text-cyan-400" />
                    <span>+91 6309043441</span>
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-3 text-slate-200">
                    <Mail size={16} className="text-cyan-400" />
                    <span>ts.sanjay2007@gmail.com</span>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <a href="https://www.linkedin.com/in/sanjay-theretipally" target="_blank" rel="noreferrer" className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200 transition hover:bg-white/10">
                    <div className="flex items-center gap-3">
                      <Linkedin size={16} className="text-cyan-400" />
                      LinkedIn
                    </div>
                  </a>
                  <a href="https://github.com/Sanjay282007" target="_blank" rel="noreferrer" className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200 transition hover:bg-white/10">
                    <div className="flex items-center gap-3">
                      <Github size={16} className="text-cyan-400" />
                      GitHub
                    </div>
                  </a>
                </div>
              </div>
            </section>

            <section className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_25px_60px_-30px_rgba(15,23,42,0.8)]">
              <h2 className="text-lg font-semibold text-white">Skills</h2>
              <div className="mt-5 grid gap-4">
                {skillCategories.map((skill) => (
                  <div key={skill.cat} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between gap-3 text-sm text-white">
                      <span>{skill.cat}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-1000" style={{ width: `${skill.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_25px_60px_-30px_rgba(15,23,42,0.8)]">
              <h2 className="text-lg font-semibold text-white">Education</h2>
              <div className="mt-5 space-y-4">
                {educationItems.map((education) => (
                  <div key={education.id} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm font-semibold text-white">{education.degree}</p>
                    <p className="mt-1 text-xs text-slate-400">{education.school}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-500">{education.period}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_25px_60px_-30px_rgba(15,23,42,0.8)]">
              <h2 className="text-lg font-semibold text-white">Certifications</h2>
              <ul className="mt-5 space-y-3 text-sm text-slate-300">
                {certifications.map((cert) => (
                  <li key={cert} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    {cert}
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>

        <footer className="mt-8 rounded-[32px] border border-white/10 bg-slate-950/70 p-6 text-center text-sm text-slate-500 shadow-[0_30px_80px_rgba(15,23,42,0.35)]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 Sanjay Theretipally</span>
            <span>Built with ❤️ and lots of ☕</span>
          </div>
          <a href="#top" className="mt-4 inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200 transition hover:bg-white/10">
            Back to top
          </a>
        </footer>
      </div>
    </motion.div>
  );
}
