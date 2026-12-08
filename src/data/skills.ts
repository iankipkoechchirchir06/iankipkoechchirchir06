import { Skill } from '../types';

/**
 * Technical skills aligned with EldoHub Tech & AI Academy's Full-Stack Web Development
 * curriculum and Ian Kipkoech Chirchir's engineering profile.
 * Supported categories: 'frontend', 'backend', 'database', 'devops', 'systems'
 */
export const SKILLS: Skill[] = [
  // Frontend Web
  {
    id: 'skill-html-css-js',
    name: 'HTML5, CSS3 & JavaScript (ES6+)',
    level: 95,
    rating: 5,
    category: 'frontend',
    yearsOfExperience: '1+ yr exp',
    featured: true,
  },
  {
    id: 'skill-react-next',
    name: 'React.js, Next.js & Vite',
    level: 93,
    rating: 5,
    category: 'frontend',
    yearsOfExperience: '1+ yr exp',
    featured: true,
  },
  {
    id: 'skill-ts-tailwind',
    name: 'TypeScript & Tailwind CSS',
    level: 94,
    rating: 5,
    category: 'frontend',
    yearsOfExperience: '1+ yr exp',
    featured: true,
  },
  {
    id: 'skill-responsive-dom',
    name: 'Responsive Design, Bootstrap & DOM / Fetch APIs',
    level: 92,
    rating: 5,
    category: 'frontend',
    yearsOfExperience: 'Mobile-First Web',
    featured: true,
  },
  {
    id: 'skill-seo-perf',
    name: 'Web Accessibility, SEO & Performance Tuning',
    level: 86,
    rating: 4,
    category: 'frontend',
    yearsOfExperience: 'EldoHub Web',
    featured: false,
  },

  // Backend & APIs
  {
    id: 'skill-node-express',
    name: 'Node.js, Express.js & EJS',
    level: 90,
    rating: 5,
    category: 'backend',
    yearsOfExperience: '1+ yr exp',
    featured: true,
  },
  {
    id: 'skill-rest-auth',
    name: 'REST API Development, JWT & Session Auth',
    level: 90,
    rating: 5,
    category: 'backend',
    yearsOfExperience: 'API & Security',
    featured: true,
  },
  {
    id: 'skill-rbac-middleware',
    name: 'Role-Based Access Control (RBAC) & Middleware',
    level: 88,
    rating: 5,
    category: 'backend',
    yearsOfExperience: 'Access Control',
    featured: false,
  },
  {
    id: 'skill-payment-apis',
    name: 'Third-Party APIs & Payment Gateways (M-Pesa / Webhooks)',
    level: 85,
    rating: 4,
    category: 'backend',
    yearsOfExperience: 'Integrations',
    featured: false,
  },

  // Databases & SQL
  {
    id: 'skill-postgres-mysql',
    name: 'PostgreSQL, MySQL & SQL Queries',
    level: 89,
    rating: 5,
    category: 'database',
    yearsOfExperience: '1+ yr exp',
    featured: true,
  },
  {
    id: 'skill-supabase',
    name: 'Supabase & Backend-as-a-Service',
    level: 88,
    rating: 5,
    category: 'database',
    yearsOfExperience: 'Cloud SQL',
    featured: true,
  },
  {
    id: 'skill-data-modelling',
    name: 'Relational Database Design & Data Modelling',
    level: 87,
    rating: 5,
    category: 'database',
    yearsOfExperience: 'Schemas & Joins',
    featured: false,
  },

  // Tools, AI Workflows & Deployment
  {
    id: 'skill-git-github',
    name: 'Git, GitHub, CLI & Agile Team Workflows',
    level: 92,
    rating: 5,
    category: 'devops',
    yearsOfExperience: '1+ yr exp',
    featured: true,
  },
  {
    id: 'skill-postman-debug',
    name: 'Postman API Testing, Debugging & VS Code',
    level: 90,
    rating: 5,
    category: 'devops',
    yearsOfExperience: 'Testing & QA',
    featured: true,
  },
  {
    id: 'skill-hosting-deploy',
    name: 'Web Hosting, Vercel / Render & Env Config',
    level: 89,
    rating: 5,
    category: 'devops',
    yearsOfExperience: 'Production Deploy',
    featured: true,
  },
  {
    id: 'skill-ai-dev',
    name: 'AI-Assisted Software Development & Prompting',
    level: 90,
    rating: 5,
    category: 'devops',
    yearsOfExperience: 'Tech & AI Academy',
    featured: true,
  },

  // Design, UI/UX & IT
  {
    id: 'skill-uiux-figma',
    name: 'UI/UX Design Principles, Figma & Wireframing',
    level: 88,
    rating: 5,
    category: 'systems',
    yearsOfExperience: 'EldoHub UI/UX',
    featured: true,
  },
  {
    id: 'skill-branding-svg',
    name: 'Digital Branding, Canva, Photoshop & SVG Icon Design',
    level: 87,
    rating: 4,
    category: 'systems',
    yearsOfExperience: 'Visual Assets',
    featured: false,
  },
  {
    id: 'skill-hardware-it',
    name: 'Computer Hardware Troubleshooting & MS Office',
    level: 85,
    rating: 4,
    category: 'systems',
    yearsOfExperience: 'IT Fundamentals',
    featured: false,
  },
];
