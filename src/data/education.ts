import { EducationItem } from '../types';

/**
 * Academic qualifications and certifications from Ian Kipkoech Chirchir's CV & Cover Letter.
 */
export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-cert-eldohub',
    institution: 'EldoHub Institute of Technology and Entrepreneurship (Tech & AI Academy)',
    degree: 'Certificate of Proficiency in Web Application Development',
    fieldOfStudy: 'Responsive, Database-Driven Full-Stack Web Applications',
    startYear: 'Jan 2026',
    endYear: 'Dec 1, 2026',
    grade: 'Awarded December 1, 2026',
    activities: 'Full-Stack Web Engineering, REST APIs, SQL Databases, UI/UX',
    description:
      'Recognizes dedication and solid technical ability in building responsive, functional, and user-friendly web applications across frontend interfaces, backend APIs, and relational databases.',
    location: 'Eldoret, Kenya',
    isCurrent: false,
    isFeatured: true,
  },
  {
    id: 'edu-eldohub',
    institution: 'EldoHub Innovation & Technology Centre',
    degree: 'Full-Stack Web Development',
    fieldOfStudy: 'Frontend Engineering, Backend APIs, SQL Databases & Deployment',
    startYear: 'Jan 2026',
    endYear: 'Dec 1, 2026',
    grade: 'Certified December 1, 2026',
    activities: 'Team Development, Digital Branding, API Testing, Git & GitHub Workflows',
    description:
      'Hands-on training covering HTML5, CSS3, JavaScript (ES6+), TypeScript, React.js, Next.js, Tailwind CSS, Node.js, Express.js, EJS, PostgreSQL, MySQL, Supabase, Postman, and web deployment.',
    location: 'Eldoret, Kenya',
    isCurrent: false,
    isFeatured: true,
  },
];
