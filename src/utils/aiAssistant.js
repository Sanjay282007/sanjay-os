import {
  profile,
  contact,
  projects,
  skillCategories,
  certifications,
  experiences,
  education,
  achievements,
} from '../data/portfolio';

const formatProjects = () =>
  projects.map((p, i) => `${i + 1}. **${p.title}** (${p.category})\n   ${p.description}\n   Tech: ${p.tech.join(', ')}`).join('\n\n');

const formatSkills = () =>
  skillCategories.map((cat) => `**${cat.name}:** ${cat.skills.join(', ')}`).join('\n');

const formatCerts = () =>
  certifications.map((c) => `• ${c.title} — ${c.issuer}${c.year ? ` (${c.year})` : ''}`).join('\n');

const formatExperience = () =>
  experiences
    .map((e) => `**${e.role}** @ ${e.company}\n${e.duties.map((d) => `  • ${d}`).join('\n')}`)
    .join('\n\n');

const formatEducation = () =>
  education.map((e) => `**${e.degree}**\n${e.institution} | ${e.period} | ${e.score}`).join('\n\n');

const formatAchievements = () => achievements.map((a) => `• ${a.text}`).join('\n');

const formatContact = () =>
  `📧 Email: ${contact.email}\n📱 Phone: ${contact.phone}\n📍 Location: ${contact.location}\n🔗 GitHub: ${contact.github}\n🔗 LinkedIn: ${contact.linkedin}`;

const formatAbout = () =>
  `I'm **${profile.name}**, a ${profile.subtitle} and ${profile.title}.\n\n${profile.bio}\n\n📍 ${profile.location}\n🎓 ${profile.education} @ ${profile.institution}\n📊 Status: ${profile.status}`;

const formatFocus = () =>
  `**Current Focus:**\n${profile.currentFocus.map((f) => `• ${f}`).join('\n')}\n\nI'm actively building AI-powered solutions for healthcare, mental health, and automation while expanding expertise in enterprise workflow tools.`;

const findProjectResponse = (normalized) => {
  const project = projects.find((project) => {
    const title = project.title.toLowerCase();
    const compactTitle = title.replace(/\s+/g, '');
    const category = project.category.toLowerCase();
    return (
      normalized.includes(title) ||
      normalized.includes(compactTitle) ||
      normalized.includes(category) ||
      project.tech.some((tech) => normalized.includes(tech.toLowerCase()))
    );
  });

  if (!project) return null;
  return `**${project.title}** (${project.category})\n\n${project.description}\n\nTech stack: ${project.tech.join(', ')}`;
};

const findCertificationResponse = (normalized) => {
  const certification = certifications.find((cert) => {
    const title = cert.title.toLowerCase();
    const issuer = cert.issuer.toLowerCase();
    return (
      normalized.includes(title) ||
      normalized.includes(title.replace(/\s+/g, '')) ||
      normalized.includes(issuer) ||
      (title.includes('dsa') && normalized.includes('dsa')) ||
      (title.includes('python') && normalized.includes('python')) ||
      (title.includes('machine learning') && normalized.includes('machine learning'))
    );
  });

  if (!certification) return null;
  return `**${certification.title}** — ${certification.issuer}${certification.year ? ` (${certification.year})` : ''}`;
};

const responses = {
  portfolio: `**Portfolio Overview:**\n\n${formatAbout()}\n\n${formatProjects()}\n\n${formatSkills()}\n\n${formatExperience()}\n\n${formatEducation()}\n\n${formatCerts()}\n\n${formatAchievements()}\n\n${formatContact()}\n\nIf you'd like a specific section, ask about projects, skills, experience, education, certifications, achievements, or contact info.`,
  about: formatAbout(),
  yourself: formatAbout(),
  projects: `**My Projects:**\n\n${formatProjects()}`,
  skills: `**Technical Skills:**\n\n${formatSkills()}`,
  certifications: `**Certifications:**\n\n${formatCerts()}`,
  certificates: `**Certifications:**\n\n${formatCerts()}`,
  experience: `**Work Experience:**\n\n${formatExperience()}`,
  education: `**Education:**\n\n${formatEducation()}`,
  achievements: `**Achievements:**\n\n${formatAchievements()}`,
  contact: `**Contact Information:**\n\n${formatContact()}`,
  focus: formatFocus(),
  resume: `**Resume Links:**\n\n• View the resume: ${profile.resumeUrl}\n• Editable resume: ${profile.resumeWordUrl}\n\nIf you need contact details or current focus, just ask!`,
  help: `I can help you with:\n• Tell me about your portfolio\n• Tell me about yourself\n• Show projects\n• Show skills\n• Show certifications\n• Show experience\n• Show education\n• Show achievements\n• Contact information\n• Current focus
• Resume link\n\nJust type your question!`,
  hello: `Hello! 👋 I'm Sanjay's AI Assistant. Ask me anything about his portfolio, skills, projects, or experience!`,
  hi: `Hi there! 👋 How can I help you explore Sanjay's portfolio today?`,
};

const sectionKeywords = {
  portfolio: ['portfolio', 'portfolio overview', 'profile overview', 'summary', 'about portfolio', 'show me your work'],
  about: ['about yourself', 'about you', 'who are you', 'tell me about', 'introduce', 'your story', 'background', 'bio', 'about me'],
  projects: ['project', 'projects', 'portfolio project', 'app', 'application', 'product', 'platform', 'solution', 'build', 'built', 'developed', 'develop'],
  skills: ['skill', 'skills', 'technolog', 'tech stack', 'stack', 'programming language', 'languages', 'frontend', 'backend', 'ai/ml', 'machine learning', 'tools', 'framework', 'library'],
  certifications: ['certif', 'certificate', 'certificates', 'credential', 'course', 'courses', 'cert'],
  experience: ['experience', 'intern', 'internship', 'work', 'job', 'employment', 'position', 'role', 'company', 'worked', 'work history'],
  education: ['education', 'degree', 'study', 'college', 'school', 'university', 'institution', 'cgpa', 'course', 'qualification'],
  achievements: ['achievement', 'accomplish', 'award', 'honor', 'hackathon', 'accomplishments', 'milestone', 'success'],
  contact: ['contact', 'email', 'phone', 'reach', 'linkedin', 'github', 'website', 'portfolio link', 'whatsapp', 'social', 'connect', 'connect with'],
  resume: ['resume', 'cv', 'curriculum vitae', 'resume link', 'download resume'],
  focus: ['focus', 'current', 'working on', 'mission', 'goal', 'passion', 'aspiration', 'interests', 'drives', 'current focus'],
  help: ['help', 'what can you', 'how do i', 'options', 'guide', 'assist', 'support', 'answer'],
  greeting: ['hello', 'hey', 'hi', 'greetings', 'yo', 'hola'],
};

export function getAIResponse(input) {
  const normalized = input.toLowerCase().trim();
  if (!normalized) return "Please type a question — try 'Show projects' or 'Tell me about yourself'.";

  const matchedSections = Object.keys(sectionKeywords).filter((section) =>
    sectionKeywords[section].some((key) => normalized.includes(key))
  );

  if (matchedSections.includes('greeting')) {
    return responses.hi;
  }

  if (matchedSections.includes('help')) {
    return responses.help;
  }

  if (matchedSections.includes('resume')) {
    return responses.resume;
  }

  const projectSpecific = findProjectResponse(normalized);
  if (projectSpecific) {
    return projectSpecific;
  }

  const certificationSpecific = findCertificationResponse(normalized);
  if (certificationSpecific) {
    return certificationSpecific;
  }

  if (matchedSections.includes('portfolio')) {
    return responses.portfolio;
  }

  const uniqueSections = Array.from(new Set(matchedSections));

  if (uniqueSections.length === 1) {
    return responses[uniqueSections[0]] || responses.help;
  }

  if (uniqueSections.length > 1) {
    const combined = uniqueSections
      .map((section) => responses[section])
      .filter(Boolean)
      .join('\n\n');

    return combined || responses.help;
  }

  return "I'm not sure about that. Try asking about projects, skills, experience, education, certifications, achievements, contact info, or current focus. Type **help** for all options.";
}

export const suggestedQuestions = [
  'Tell me about your portfolio',
  'Tell me about yourself',
  'Show projects',
  'Show skills',
  'Show certifications',
  'Show experience',
  'Show education',
  'Show achievements',
  'Contact information',
  'Current focus',
  'Show resume',
];
