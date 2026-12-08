import { Experience } from '../types';

/**
 * Work history and practical training based on Ian Kipkoech Chirchir's CV & Cover Letter.
 */
export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-fullstack-projects',
    role: 'Full-Stack Web Developer (Projects & Training)',
    company: 'EldoHub Tech and AI Academy / Independent Web Projects',
    location: 'Eldoret, Kenya (Remote & On-site)',
    period: 'Jan 2026 – Present',
    description: [
      'Built responsive, database-driven web applications from frontend interface to backend server functionality using HTML5, CSS3, JavaScript (ES6+), TypeScript, React.js, Next.js, and Tailwind CSS.',
      'Engineered REST APIs with Node.js and Express.js (plus EJS templates), implementing authentication, session handling, and role-based access control (RBAC) backed by PostgreSQL, MySQL, and Supabase.',
      'Designed relational data models, tested API endpoints in Postman, integrated third-party APIs and payment gateway concepts, and managed source code with Git and GitHub.',
    ],
    skills: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'MySQL',
      'Supabase',
    ],
  },
  {
    id: 'exp-eldohub-training',
    role: 'Practical Technology Training',
    company: 'EldoHub Innovation & Technology Centre',
    location: 'Eldoret, Kenya',
    period: 'Jan 2026 – Dec 1, 2026',
    description: [
      'Collaborated with peers on team-based web development activities, strengthening communication, analytical problem-solving, and teamwork.',
      'Applied digital branding, layout, and UI/UX principles in design-focused tasks using Canva, basic Adobe Photoshop, and custom SVG logo/icon design.',
      'Developed practical knowledge of computer hardware fundamentals, troubleshooting, and basic maintenance.',
      'Applied full-stack web development concepts, environment configuration, and professional Git workflows across end-to-end builds.',
    ],
    skills: [
      'UI/UX Principles',
      'SVG Logo Design',
      'Canva',
      'Git & GitHub',
      'Postman',
      'Computer Hardware',
    ],
  },
];
