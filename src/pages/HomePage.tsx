import React from 'react';
import {
  ArrowRight,
  MessageCircle,
  Github,
  Linkedin,
  Mail,
  Globe,
  Wrench,
  Briefcase,
  Code2,
  Layers,
  AtSign,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PersonalInfo, GitHubProject, LiveDeployment } from '../types';
import { getAvatarShapeStyle } from '../utils/avatarShape';
import { WHATSAPP_READY_LINKS, buildWhatsAppUrl } from '../data/profile';
import WhatsAppReadyPicker from '../components/WhatsAppReadyPicker';

interface HomePageProps {
  personalInfo: PersonalInfo;
  projects: GitHubProject[];
  deployments: LiveDeployment[];
  onNavigate: (route: string) => void;
  onOpenWhatsApp: () => void;
  onSelectProject: (project: GitHubProject) => void;
}

export default function HomePage({
  personalInfo,
  projects,
  deployments,
  onNavigate,
  onOpenWhatsApp,
  onSelectProject,
}: HomePageProps) {
  const featuredProjects = projects.filter((p) => p.isFeatured).slice(0, 3);
  if (featuredProjects.length === 0) {
    featuredProjects.push(...projects.slice(0, 3));
  }

  const whatsAppNumber = (personalInfo.whatsAppPhone || '254143791311').replace(/[^0-9]/g, '');
  const username = personalInfo.username || 'iankipkoechchirchir06';

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* ===================================================================== */}
      {/* EDITORIAL HERO SPLIT                                                  */}
      {/* ===================================================================== */}
      <section className="space-y-8 w-full min-w-0">
        {/* Clean Unboxed Kicker Line */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-600 dark:text-slate-400"
        >
          <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
            {personalInfo.availabilityStatus || 'On-site (Nairobi & Eldoret) · Hybrid (Kenya) · Global Remote'}
          </span>
        </motion.div>

        {/* Hero Split Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full min-w-0">
          {/* Left Column: Typography & Actions */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-6 min-w-0">
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.08] text-balance"
              >
                Hi, I&apos;m{' '}
                <span className="text-emerald-600 dark:text-emerald-400">
                  {personalInfo.name}
                </span>
                .
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.1 }}
                className="text-base sm:text-xl text-slate-700 dark:text-slate-300 font-medium leading-relaxed max-w-2xl"
              >
                {personalInfo.title}.{' '}
                {personalInfo.shortTagline ||
                  'Building responsive, database-driven web applications from frontend interface to backend REST APIs and SQL databases.'}
              </motion.p>

              {personalInfo.bio && (
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.15 }}
                  className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed"
                >
                  {personalInfo.bio}
                </motion.p>
              )}
            </div>

            <div className="space-y-5">
              {/* Primary Actions */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.2 }}
                className="flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="px-5 py-3 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 font-semibold text-xs sm:text-sm rounded-xl transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>WhatsApp Ready Links</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-4 py-3 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold text-xs sm:text-sm transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact</span>
                </button>
              </motion.div>

              {/* Direct Handle Links */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.25 }}
                className="pt-4 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono"
              >
                <a
                  href={buildWhatsAppUrl(whatsAppNumber, WHATSAPP_READY_LINKS[3]?.message)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={personalInfo.github || `https://github.com/${username}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>github.com/{username}</span>
                </a>
                <a
                  href={personalInfo.linkedIn || `https://www.linkedin.com/in/${username}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-500" />
                  <span>in/{username}</span>
                </a>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Editorial Profile Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="lg:col-span-4 flex"
          >
            <div className="w-full p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-center shadow-sm dark:shadow-none">
              <div className="flex items-center gap-4">
                <div
                  style={getAvatarShapeStyle(personalInfo.avatarShape)}
                  className="w-20 h-20 sm:w-24 sm:h-24 overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shrink-0"
                >
                  {personalInfo.avatarUrl ? (
                    <img
                      src={personalInfo.avatarUrl}
                      alt={personalInfo.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-mono font-black text-2xl text-emerald-600 dark:text-emerald-400">
                      IK
                    </div>
                  )}
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                    {personalInfo.name}
                  </div>
                  <div className="flex items-center gap-1 text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold truncate">
                    <AtSign className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{username}</span>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {personalInfo.title}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Key Figures Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-4 border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900/50 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 overflow-hidden"
        >
          <div className="p-5">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
              {personalInfo.stats.yearsExperience || '1+ yr'}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Engineering &amp; Experience
            </div>
          </div>
          <div className="p-5">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">
              Dec 1, 2026
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Web App Proficiency Cert.
            </div>
          </div>
          <div className="p-5">
            <div className="text-2xl sm:text-3xl font-extrabold text-teal-600 dark:text-teal-400 font-mono tabular-nums">
              Global
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Remote &amp; Kenya On-site
            </div>
          </div>
          <div className="p-5">
            <div className="text-2xl sm:text-3xl font-extrabold text-cyan-600 dark:text-cyan-400 font-mono tabular-nums">
              Full-Stack
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Web Development Focus
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================== */}
      {/* FEATURED SYSTEMS SHOWCASE                                             */}
      {/* ===================================================================== */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-4">
          <div>
            <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
              Selected Showcase
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured Web Systems
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="text-xs font-mono text-emerald-600 dark:text-emerald-400 hover:underline font-semibold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <span>View All {projects.length} Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {featuredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => onSelectProject(proj)}
                className="group bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 shadow-sm hover:shadow-md dark:shadow-none cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
                    {proj.imageUrl ? (
                      <img
                        src={proj.imageUrl}
                        alt={proj.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-950 text-slate-500">
                        <Code2 className="w-8 h-8 text-emerald-600/50 dark:text-emerald-500/50 mb-1" />
                        <span className="text-xs font-mono">{proj.name}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-100">
                      <span>{proj.language || 'TypeScript'}</span>
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {proj.techStack.slice(0, 3).join(' · ')}
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors text-base line-clamp-1">
                      {proj.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500 dark:text-slate-400">
                    {proj.isOpenSource !== false ? 'Open Source' : proj.language || 'Web App'}
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center space-y-2 bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              No projects listed yet
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Add your project entries in <code className="font-mono text-emerald-600 dark:text-emerald-400">src/data/projects.ts</code>.
            </p>
          </div>
        )}
      </section>

      {/* ===================================================================== */}
      {/* PORTFOLIO SECTIONS DIRECTORY                                          */}
      {/* ===================================================================== */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 dark:border-slate-800/80 pb-4">
          <div>
            <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
              Site Directory
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Explore Portfolio Sections
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-mono">
            Projects, deployments, skills &amp; direct contact
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            onClick={() => onNavigate('projects')}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all group cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <Layers className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors flex items-center justify-between">
                <span>Featured Projects</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Explore {projects.length} repositories, full-stack web apps, and architecture highlights.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
              <span>View Projects</span>
              <span className="tabular-nums">{projects.length} Listed</span>
            </div>
          </div>

          <div
            onClick={() => onNavigate('deployments')}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-teal-500/50 transition-all group cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <Globe className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors flex items-center justify-between">
                <span>Live Deployments</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Production websites and active client web applications deployed online.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono text-teal-600 dark:text-teal-400 font-semibold">
              <span>View Deployments</span>
              <span className="tabular-nums">{deployments.length} Active</span>
            </div>
          </div>

          <div
            onClick={() => onNavigate('skills')}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all group cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <Wrench className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
                <span>Competencies &amp; Skills</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                React, Next.js, Node.js, Express, PostgreSQL, MySQL, Supabase, and UI/UX design tools.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold">
              <span>View Skills</span>
              <span>Full Matrix</span>
            </div>
          </div>

          <div
            onClick={() => onNavigate('experience')}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 transition-all group cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <Briefcase className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors flex items-center justify-between">
                <span>Experience &amp; Education</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                EldoHub training (Jan – Dec 2026), Web App Proficiency Certificate (Dec 1, 2026), strengths, languages, and references.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono text-amber-600 dark:text-amber-400 font-semibold">
              <span>View Timeline</span>
              <span>Career · Certs · Refs</span>
            </div>
          </div>

          <div
            onClick={() => onNavigate('contact')}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all group cursor-pointer flex flex-col justify-between md:col-span-2 lg:col-span-2"
          >
            <div className="space-y-3">
              <MessageCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors flex items-center justify-between">
                <span>Direct WhatsApp &amp; Contact</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Connect directly via ready-made WhatsApp links with pre-filled messages, QR code, or email.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
              <span>Open Contact Page</span>
              <span>WhatsApp Links · QR · Email</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* READY WHATSAPP LINKS SECTION                                          */}
      {/* ===================================================================== */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 dark:border-slate-800/80 pb-4">
          <div>
            <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
              Instant WhatsApp Chat
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Ready WhatsApp Links
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-mono">
            Select a topic from the dropdown to preview and open WhatsApp
          </p>
        </div>

        <WhatsAppReadyPicker whatsAppNumber={whatsAppNumber} />
      </section>

      {/* ===================================================================== */}
      {/* FAST ACTION CALLOUT                                                   */}
      {/* ===================================================================== */}
      <section className="p-8 sm:p-10 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left max-w-xl">
          <div className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
            Ready to Connect? · @{username}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight text-balance">
            Let&apos;s build something together.
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Based in Kenya — available on-site in Nairobi and Eldoret, hybrid elsewhere in Kenya, and globally remote for full-stack web development roles and projects.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl(whatsAppNumber, WHATSAPP_READY_LINKS[0]?.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 font-semibold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            All Contact Options
          </button>
        </div>
      </section>
    </div>
  );
}
