import React from 'react';
import { Wrench, ArrowLeft, Cpu, Database, Layers } from 'lucide-react';
import { Skill } from '../types';
import SkillsSection from '../components/SkillsSection';

interface SkillsPageProps {
  skills: Skill[];
  onNavigate: (route: string) => void;
}

export default function SkillsPage({ skills, onNavigate }: SkillsPageProps) {
  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Breadcrumb & Navigation Top */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-4">
        <div className="flex items-center space-x-2 text-xs font-mono text-slate-500 dark:text-slate-400">
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Overview</span>
          </button>
          <span>/</span>
          <span className="text-blue-600 dark:text-blue-400 font-semibold">
            Technical Competencies
          </span>
        </div>
      </div>

      {/* Page Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-700 dark:text-blue-400 text-xs font-mono font-bold">
          <Wrench className="w-3.5 h-3.5" />
          <span>FULL-STACK ENGINEERING CAPABILITIES</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Technical Competencies &amp; Architecture
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          Languages, web frameworks, SQL databases, and API testing workflows used to build responsive, database-driven web applications.
        </p>
      </div>

      {/* Core Engineering Disciplines Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 shadow-sm dark:shadow-none space-y-2">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold uppercase">
            <Layers className="w-4 h-4" />
            <span>Frontend Web</span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            HTML5, CSS3, JavaScript (ES6+), TypeScript, React.js, Next.js, Tailwind CSS, UI/UX principles, and SVG logo/icon design.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 shadow-sm dark:shadow-none space-y-2">
          <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 font-mono text-xs font-bold uppercase">
            <Cpu className="w-4 h-4" />
            <span>Backend &amp; REST APIs</span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            Node.js, Express.js, EJS templating, REST API development and integration, authentication, session handling, and role-based access control.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 shadow-sm dark:shadow-none space-y-2">
          <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-mono text-xs font-bold uppercase">
            <Database className="w-4 h-4" />
            <span>SQL Databases &amp; Deployment</span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            PostgreSQL, MySQL, Supabase, relational data modelling, Postman API testing, Git &amp; GitHub workflows, and web hosting deployment.
          </p>
        </div>
      </div>

      {/* Main Skills Matrix Component */}
      <SkillsSection skills={skills} />
    </div>
  );
}
