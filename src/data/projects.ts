import { GitHubProject } from '../types';

export const PROJECT_CATEGORIES: string[] = [
  'all',
  'frontend',
  'backend',
  'fullstack',
  'database',
  'devops',
];

/**
 * Edit or add your portfolio projects directly in this file.
 * Place project cover images inside `public/images/` and reference them like `/images/your-image.jpg`.
 */
export const PROJECTS: GitHubProject[] = [
  {
    id: 'proj-kipkoech06',
    name: 'Kipkoech06 Developer Portfolio',
    description:
      'Personal full-stack web developer portfolio built with React, TypeScript, Tailwind CSS, and Vite featuring responsive navigation, system-aware light/dark themes, and direct WhatsApp ready-link integration.',
    repoUrl: 'https://github.com/iankipkoechchirchir06/Kipkoech06',
    demoUrl: 'https://kipkoech06.vercel.app/',
    imageUrl: '/images/kipkoech-portfolio.jpg',
    language: 'TypeScript',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Three.js'],
    skills: ['Frontend Architecture', 'Responsive Web UI', '3D WebGL'],
    categories: ['frontend', 'fullstack'],
    isFeatured: true,
    isOpenSource: true,
    highlights: [
      'System-aware Light and Dark theme engine with manual override',
      'Direct WhatsApp pre-filled ready links and QR code generator',
      'Clean file-driven architecture with zero external database dependency',
    ],
  },
  {
    id: 'proj-makao-realtors',
    name: 'Makao Realtors',
    description:
      'Modern real estate property showcase and client inquiry web platform built for browsing residential and commercial listings with fast search filtering and direct WhatsApp agent contact.',
    repoUrl: 'https://github.com/iankipkoechchirchir06',
    demoUrl: 'https://kipkoech06.vercel.app/',
    imageUrl: '/images/makao-realtors.jpg',
    language: 'TypeScript',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    skills: ['Full-Stack Web', 'UI/UX Design', 'Search Filtering'],
    categories: ['fullstack', 'frontend'],
    isFeatured: true,
    isOpenSource: true,
    highlights: [
      'Responsive property catalog optimized across desktop and small viewports',
      'Fast filtering by location, property type, and budget range',
      'Direct WhatsApp inquiry workflow for instant buyer-agent connection',
    ],
  },
];
