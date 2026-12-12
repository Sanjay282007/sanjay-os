import { lazy } from 'react';

export const windowComponents = {
  About: lazy(() => import('../windows/AboutWindow')),
  Skills: lazy(() => import('../windows/SkillsWindow')),
  Projects: lazy(() => import('../windows/ProjectsWindow')),
  Experience: lazy(() => import('../windows/ExperienceWindow')),
  Education: lazy(() => import('../windows/EducationWindow')),
  Certificates: lazy(() => import('../windows/CertificatesWindow')),
  Achievements: lazy(() => import('../windows/AchievementsWindow')),
  Contact: lazy(() => import('../windows/ContactWindow')),
  Terminal: lazy(() => import('../windows/TerminalWindow')),
  AIAssistant: lazy(() => import('../windows/AIAssistantWindow')),
};

export const windowDefaults = {
  About: { title: 'About.exe', size: { width: 600, height: 500 }, position: { x: 100, y: 100 } },
  Skills: { title: 'Skills.exe', size: { width: 800, height: 600 }, position: { x: 150, y: 150 } },
  Projects: { title: 'Projects.exe', size: { width: 900, height: 650 }, position: { x: 200, y: 200 } },
  Experience: { title: 'Experience.exe', size: { width: 750, height: 550 }, position: { x: 120, y: 130 } },
  Education: { title: 'Education.exe', size: { width: 700, height: 600 }, position: { x: 180, y: 160 } },
  Certificates: { title: 'Certificates.exe', size: { width: 750, height: 550 }, position: { x: 140, y: 120 } },
  Achievements: { title: 'Achievements.exe', size: { width: 700, height: 520 }, position: { x: 160, y: 160 } },
  Contact: { title: 'Contact.exe', size: { width: 650, height: 500 }, position: { x: 160, y: 150 } },
  Terminal: { title: 'Terminal.exe', size: { width: 800, height: 500 }, position: { x: 250, y: 250 } },
  AIAssistant: { title: 'AIAssistant.exe', size: { width: 480, height: 620 }, position: { x: 300, y: 80 } },
};
