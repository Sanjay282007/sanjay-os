import { Code, Trophy, Award, Zap, Star, Cpu } from 'lucide-react';
import resumePdf from '../assets/Sanjay_Resume_SDE.pdf';

export const profile = {
  name: 'Sanjay Theretipally',
  title: 'Software Engineer',
  subtitle: 'AI/ML Engineer',
  roles: ['AI/ML Engineer', 'Software Engineer', 'Full Stack Developer', 'Agentic AI Builder'],
  tagline: 'Building intelligent software solutions, AI-powered applications, and automation systems that solve real-world problems.',
  bio: 'Passionate about leveraging software engineering, artificial intelligence, and automation to build scalable products, optimize workflows, and create exceptional user experiences.',
  institution: 'Vignan Institute of Technology and Science',
  location: 'Telangana, India',
  status: 'Final Year Student',
  education: 'B.Tech CSE (AI/ML)',
  languages: ['English', 'Telugu', 'Hindi'],
  currentFocus: ['Generative AI', 'Agentic AI', 'Full Stack Development', 'ServiceNow'],
  drives: [
    'Solving real-world problems with AI & automation',
    'Building impactful products that create meaningful change',
    'Continuous learning and mastering emerging technologies',
    'Contributing to projects that make a real difference',
  ],
  resumeUrl: resumePdf,
  resumeWordUrl: 'https://docs.google.com/document/d/1-yFKuJIk66K1lBoAacsxkj4Nb53lH_i2/edit?usp=sharing&ouid=118041306174064583213&rtpof=true&sd=true',
};

export const contact = {
  email: 'sanjaytheretipal@gmail.com',
  altEmail: 'ts.sanjay2007@gmail.com',
  phone: '+91 63090 43441',
  location: 'Telangana, India',
  github: 'https://github.com/Sanjay282007',
  linkedin: 'https://linkedin.com/in/sanjay-theretipally',
  whatsapp: 'https://wa.me/+916309043441',
  portfolio: 'https://sanjay282007.github.io/Sanjay-Portfolio',
};

export const stats = [
  { label: 'DSA Problems', value: '100+' },
  { label: 'Technologies Explored', value: '20+' },
  { label: 'Certifications', value: '15+' },
  { label: 'Internships', value: '3' },
  { label: 'Projects', value: '5+' },
  { label: 'Hackathons', value: '2+' },
];

export const skillCategories = [
  { name: 'Programming', color: 'from-blue-400 to-cyan-500', skills: ['Python', 'Java', 'JavaScript', 'C'] },
  { name: 'Frontend', color: 'from-cyan-400 to-blue-500', skills: ['React', 'HTML', 'CSS', 'Tailwind'] },
  { name: 'Backend', color: 'from-blue-400 to-indigo-500', skills: ['Node.js', 'Firebase', 'MongoDB'] },
  { name: 'AI/ML', color: 'from-purple-400 to-blue-500', skills: ['Machine Learning', 'TensorFlow', 'NLP', 'OpenCV'] },
  { name: 'Tools', color: 'from-cyan-400 to-teal-500', skills: ['Git', 'GitHub', 'Docker', 'AWS', 'Postman', 'VS Code'] },
];

export const projects = [
  {
    title: 'Sahayaa',
    category: 'AI Mental Wellness',
    description: 'Privacy-first AI-powered mental wellness assistant supporting users facing bullying, harassment, loneliness with sign language and multilingual support.',
    tech: ['Python', 'React', 'NLP', 'Firebase'],
    icon: '🧠',
  },
  {
    title: 'ConnectCare',
    category: 'Social Impact Platform',
    description: 'Community support platform connecting senior citizens, orphanages, NGOs, and volunteers to reduce loneliness and strengthen relationships.',
    tech: ['React', 'Firebase', 'Node.js'],
    icon: '❤️',
  },
  {
  title: 'Medical Fraud Detection',
  category: 'Healthcare Analytics',
  description: 'AI-powered healthcare fraud detection platform that identifies suspicious insurance claims, billing anomalies, and fraudulent medical transactions using machine learning and predictive analytics.',
  tech: ['Python', 'Flask', 'Scikit-Learn', 'SQL'],
  icon: '🛡️',
  },
  {
    title: 'Customer Support Multi-Agent',
    category: 'AI Automation',
    description: 'AI-powered customer support platform using multiple intelligent agents for automated query handling and workflow automation.',
    tech: ['Python', 'LangChain', 'Multi-Agent'],
    icon: '🤖',
  },
  {
    title: 'MedLink 2.0',
    category: 'Healthcare Platform',
    description: 'Healthcare management and medication reminder platform with scheduling, reminders, stock monitoring, and expiry alerts.',
    tech: ['React', 'Firebase', 'Node.js'],
    icon: '⚕️',
  },
];

export const experiences = [
  {
    role: 'ServiceNow Virtual Intern',
    company: 'ServiceNow (SmartBridge / AICTE)',
    period: 'Virtual Program',
    icon: '☁️',
    duties: [
      'ServiceNow Administration Fundamentals',
      'Workflow Automation',
      'Automated Test Framework (ATF)',
      'Reports & Analytics',
      'Agentic AI Exposure',
      'ITSM Concepts',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'Vault of Codes',
    period: 'Internship',
    icon: '🌐',
    duties: ['Responsive Web Development', 'Frontend Optimization', 'Git/GitHub Collaboration'],
  },
  {
    role: 'Python Programming Intern',
    company: 'Vault of Codes',
    period: 'Internship',
    icon: '🐍',
    duties: ['Data Preprocessing Automation', 'Pandas & NumPy', 'OOP Implementation', 'Data Visualization'],
  },
];

export const education = [
  {
    degree: 'B.Tech in Computer Science Engineering (AI/ML)',
    institution: 'Vignan Institute of Technology and Science',
    period: '2023 – 2027',
    score: 'CGPA: 8.5/10',
    icon: '🎓',
    highlights: ['AI & ML Specialization', 'Software Engineering', 'Data Structures & Algorithms'],
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'SR Junior College',
    period: '2021 – 2023',
    score: '94% Aggregate',
    icon: '📚',
    highlights: ['Mathematics', 'Physics', 'Chemistry'],
  },
  {
    degree: 'SSC',
    institution: 'Bhashyam High School',
    period: '2021',
    score: 'GPA: 10/10',
    icon: '📖',
    highlights: ['Academic Excellence', 'Science & Mathematics'],
  },
];

export const certifications = [
  { title: 'Python for Data Science', issuer: 'IBM', year: '2025', icon: '🐍' },
  { title: 'Programming, DSA Using Python', issuer: 'NPTEL', year: '2025', icon: '📊' },
  { title: 'AI Buildathon Participant', issuer: 'OpenAI Academy × NxtWave', year: '2025', icon: '🧠' },
  { title: 'Machine Learning Fundamentals', issuer: 'Infosys Springboard', year: '2025', icon: '🤖' },
  { title: 'Frontend Development (HTML5 & CSS3)', issuer: 'TASK', year: '2025', icon: '🌐' },
  { title: 'Programming in java', issuer: 'NPTEL', year: '2025', icon: '☕' },
  { title: 'More certifications on LinkedIn', issuer: 'LinkedIn', year: '', icon: '🔗' },
];

export const achievements = [
  { icon: Cpu, text: '20+ Technologies Explored', color: 'text-orange-400' },
  { icon: Code, text: '5+ Projects Completed', color: 'text-purple-400' },
  { icon: Trophy, text: '100+ DSA Problems Solved', color: 'text-yellow-400' },
  { icon: Award, text: '15+ Certifications Earned', color: 'text-cyan-400' },
  { icon: Zap, text: '3 Internships Completed', color: 'text-emerald-400' },
  { icon: Star, text: '2+ Hackathons Participated', color: 'text-blue-400' },
];

export const desktopApps = [
  { id: 'About', label: 'About.exe', icon: '👤' },
  { id: 'Skills', label: 'Skills.exe', icon: '🛠️' },
  { id: 'Projects', label: 'Projects.exe', icon: '💻' },
  { id: 'Experience', label: 'Experience.exe', icon: '💼' },
  { id: 'Education', label: 'Education.exe', icon: '🎓' },
  { id: 'Certificates', label: 'Certificates.exe', icon: '📜' },
  { id: 'Achievements', label: 'Achievements.exe', icon: '🏆' },
  { id: 'Contact', label: 'Contact.exe', icon: '📞' },
  { id: 'Resume', label: 'Resume.pdf', icon: '📑' },
  { id: 'Terminal', label: 'Terminal.exe', icon: '📟' },
];

export const mobileApps = [
  { id: 'About', label: 'About', icon: '👤' },
  { id: 'Skills', label: 'Skills', icon: '🛠️' },
  { id: 'Projects', label: 'Projects', icon: '💻' },
  { id: 'Experience', label: 'Experience', icon: '💼' },
  { id: 'Education', label: 'Education', icon: '🎓' },
  { id: 'Certificates', label: 'Certificates', icon: '📜' },
  { id: 'Achievements', label: 'Achievements', icon: '🏆' },
  { id: 'Contact', label: 'Contact', icon: '📞' },
  { id: 'AIAssistant', label: 'AI Assistant', icon: '🤖' },
  { id: 'Resume', label: 'Resume.pdf', icon: '📑' }
];
