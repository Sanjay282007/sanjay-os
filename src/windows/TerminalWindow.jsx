import { useState, useRef, useEffect, memo } from 'react';
import { motion } from 'framer-motion';
import { useDesktop } from '../hooks/useDesktop';
import { contact, profile } from '../data/portfolio';

const commands = {
  whoami: `${profile.name}\n${profile.title} | ${profile.subtitle} | Full Stack Developer`,
  about: `I am ${profile.name}, a ${profile.education} student at ${profile.institution}. I build intelligent software solutions and automation systems that solve real-world problems.`,
  skills: 'Programming: Python, Java, C, SQL\nFrontend: HTML5, CSS3, JavaScript\nBackend: REST APIs, Firebase\nAI/ML: Scikit-learn, TensorFlow, NLP, Generative AI, Agentic AI',
  projects: '1. Sahayaa - AI Mental Wellness\n2. ConnectCare - Social Impact Platform\n3. Customer Churn Prediction\n4. MedLink - Healthcare Management',
  experience: '1. ServiceNow Virtual Intern\n2. Web Development Intern @ Vault of Codes\n3. Python Programming Intern @ Vault of Codes',
  education: `B.Tech CSE (AI & ML) @ VITS\nExpected 2027 | CGPA: 8.5`,
  certificates: 'IBM Python for Data Science\nNPTEL DSA Using Python\nOpenAI Academy Buildathon\nInfosys ML Fundamentals\nTASK Frontend Dev',
  achievements: '15+ Projects\n100+ DSA Problems\n5+ Certifications\n3 Internships\n2+ Hackathons',
  github: 'Redirecting to github.com/Sanjay282007...',
  linkedin: 'Redirecting to linkedin.com/in/sanjay-theretipally...',
  resume: 'Opening simulated Resume.pdf viewer...',
  contact: `Email: ${contact.altEmail}\nPhone: ${contact.phone}\nLocation: ${contact.location}`,
  mission: 'Current Mission:\nBuilding AI-powered solutions for healthcare, mental health and automation.',
  status: 'SYSTEM STATUS: ONLINE\nProjects Active: 15+\nLearning Mode: ACTIVE\nOpen To Opportunities: YES',
  ai: 'Opening AIAssistant.exe...',
  clear: '',
  help: 'Available Commands: about, skills, projects, experience, education, certificates, achievements, resume, github, linkedin, contact, ai, clear, whoami, mission, status',
};

function TerminalWindow() {
  const [history, setHistory] = useState([]);
  const [isBooting, setIsBooting] = useState(true);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const scrollRef = useRef(null);
  const { openWindow } = useDesktop();

  useEffect(() => {
    setIsBooting(false);
    setHistory([{ type: 'output', content: 'Welcome. Type "help" for available commands.' }]);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [history]);

  const handleCommand = (cmd) => {
    const raw = cmd.trim();
    const trimmed = raw.toLowerCase().replace(/\.(exe|pdf)$/, '');
    if (!raw) return;

    setHistory((prev) => [...prev, { type: 'command', content: raw }]);
    setCmdHistory((prev) => [raw, ...prev]);
    setHistoryIdx(-1);

    if (trimmed === 'clear') {
      setHistory([]);
    } else if (trimmed === 'github') {
      window.open(contact.github, '_blank');
      setHistory((prev) => [...prev, { type: 'output', content: commands.github }]);
    } else if (trimmed === 'linkedin') {
      window.open(contact.linkedin, '_blank');
      setHistory((prev) => [...prev, { type: 'output', content: commands.linkedin }]);
    } else if (trimmed === 'resume') {
      window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer');
      setHistory((prev) => [...prev, { type: 'output', content: commands.resume }]);
    } else if (trimmed in commands) {
      setHistory((prev) => [...prev, { type: 'output', content: commands[trimmed] }]);
      const windowMap = {
        about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Experience',
        education: 'Education', certificates: 'Certificates', achievements: 'Achievements',
        contact: 'Contact', ai: 'AIAssistant',
      };
      if (windowMap[trimmed]) openWindow(windowMap[trimmed]);
    } else {
      setHistory((prev) => [...prev, { type: 'output', content: `Unknown command: ${trimmed}. Type 'help' for available commands.` }]);
    }
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIdx < cmdHistory.length - 1) {
        const next = historyIdx + 1;
        setHistoryIdx(next);
        setInput(cmdHistory[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(cmdHistory[next]);
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    }
  };

  return (
    <div className="flex flex-col h-full bg-black/40">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-1 font-mono text-[11px] sm:text-xs">
        {history.map((entry, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
            {entry.type === 'command' ? (
              <div className="text-cyan-400">
                <span className="text-slate-500">visitor@sanjay-os:~$</span> {entry.content}
              </div>
            ) : (
              <div className="text-slate-300 whitespace-pre-wrap break-words">{entry.content}</div>
            )}
          </motion.div>
        ))}
      </div>
      <div className="border-t border-white/10 p-4 sm:p-3 bg-black/20 sticky bottom-0">
        <div className="flex items-start sm:items-center gap-2">
          <span className="text-cyan-400 text-[11px] sm:text-xs font-mono mt-1 sm:mt-0">visitor@sanjay-os:~$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCommand(input);
              else handleKeyDown(e);
            }}
            placeholder={isBooting ? 'Booting system...' : "Type 'help' to start..."}
            disabled={isBooting}
            className="flex-1 bg-transparent text-white text-base sm:text-xs focus:outline-none placeholder-slate-600 appearance-none"
            autoFocus
          />
        </div>
      </div>
    </div>
  );
}

export default memo(TerminalWindow);
