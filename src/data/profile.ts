import { PersonalInfo, WhatsAppReadyLink } from '../types';

/**
 * Edit your personal profile details here.
 * Leave `avatarUrl` empty ('') to show your initials ('IK'),
 * or set it to a local image path in `/public`.
 */
export const PERSONAL_INFO: PersonalInfo = {
  name: 'Ian Kipkoech Chirchir',
  username: 'iankipkoechchirchir06',
  title: 'Full-Stack Web Developer',
  location: 'Kenya (On-site: Nairobi & Eldoret · Hybrid) · Global Remote',
  email: 'iankipkoechchirchir06@gmail.com',
  phone: '+254 143 791 311',
  whatsAppPhone: '254143791311',
  github: 'https://github.com/iankipkoechchirchir06',
  linkedIn: 'https://www.linkedin.com/in/iankipkoechchirchir06',
  education: 'EldoHub Innovation & Technology Centre (Jan 2026 – Dec 1, 2026)',
  certification:
    'Certificate of Proficiency in Web Application Development — EldoHub Tech and AI Academy (Dec 1, 2026)',
  availabilityStatus: 'On-site (Nairobi & Eldoret) · Hybrid (Kenya) · Global Remote',
  shortTagline:
    'Building responsive, database-driven web applications from frontend interface to backend REST APIs and SQL databases.',
  bio: '',
  avatarUrl: '/images/profile.jpg',
  avatarShape: 'squircle',
  languages: [
    { name: 'English', proficiency: 'Native / Fluent' },
    { name: 'Kiswahili', proficiency: 'Native / Fluent' },
  ],
  coreStrengths: [
    'Analytical problem-solving',
    'Creative thinking',
    'Teamwork & collaboration',
    'Time management',
    'Adaptability',
    'Attention to detail',
    'Clear communication',
  ],
  references: [
    {
      name: 'Albert Kipchirchir',
      role: 'Principal, Tech and AI Academy, EldoHub',
      contact: '+254 717 481 718',
    },
    {
      name: 'Magdaline Chepkemoi',
      role: 'Director, EldoHub Innovation & Technology Centre',
      contact: 'Eldoret, Kenya',
    },
  ],
  stats: {
    completedProjects: 2,
    githubCommits: '500+',
    openSourceContribs: 12,
    clientSatisfaction: '100%',
    yearsExperience: '1+ yr',
  },
};

/**
 * Ready-to-use WhatsApp connection links with pre-filled messages.
 * Edit the titles, descriptions, or pre-filled `message` text directly here.
 */
export const WHATSAPP_READY_LINKS: WhatsAppReadyLink[] = [
  {
    id: 'project-inquiry',
    title: 'Full-Stack Web Project',
    description: 'Start a conversation about building a website, SaaS, or database-driven web app.',
    message:
      "Hi Ian, I viewed your portfolio and I'd like to discuss building a full-stack web application. Here is what I have in mind:",
  },
  {
    id: 'hiring-role',
    title: 'Full-Stack Web Developer Role',
    description: 'Reach out about a full-time, internship, or freelance web developer opportunity.',
    message:
      "Hello Ian, we're looking for a Full-Stack Web Developer and would love to discuss your portfolio and availability.",
  },
  {
    id: 'consulting',
    title: 'Backend, API & Database Support',
    description: 'Ask about Node.js/Express REST APIs, PostgreSQL/MySQL/Supabase integration, or deployment.',
    message:
      'Hi Ian, I need help with a full-stack web system, REST API, or SQL database setup. Can we talk?',
  },
  {
    id: 'quick-chat',
    title: 'Quick Hello / General Chat',
    description: 'Send a direct message for any general question or collaboration.',
    message:
      'Hi Ian! I checked out your portfolio (@iankipkoechchirchir06) and wanted to connect on WhatsApp.',
  },
];

export function buildWhatsAppUrl(phoneNumber: string, message?: string): string {
  const cleanPhone = (phoneNumber || '254143791311').replace(/[^0-9]/g, '');
  if (!message || !message.trim()) {
    return `https://wa.me/${cleanPhone}`;
  }
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message.trim())}`;
}
