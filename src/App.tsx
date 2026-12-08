import React, { useState, useEffect } from 'react';
import {
  Github,
  Linkedin,
  MessageCircle,
} from 'lucide-react';

// Static Editable Data Files
import {
  PERSONAL_INFO,
  PROJECTS,
  PROJECT_CATEGORIES,
  DEPLOYMENTS,
  SKILLS,
  EXPERIENCES,
  EDUCATION,
  WHATSAPP_READY_LINKS,
  buildWhatsAppUrl,
} from './data/portfolioData';
import { GitHubProject, PublicRoute } from './types';

// Components
import Navbar from './components/Navbar';
import ThemeToggle, { ThemeMode, ResolvedTheme } from './components/ThemeToggle';
import ProjectDetailsModal from './components/ProjectDetailsModal';
import WhatsAppModal from './components/WhatsAppModal';

// Pages
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import DeploymentsPage from './pages/DeploymentsPage';
import SkillsPage from './pages/SkillsPage';
import ExperiencePage from './pages/ExperiencePage';
import ContactPage from './pages/ContactPage';

const VALID_ROUTES: PublicRoute[] = [
  'overview',
  'projects',
  'deployments',
  'skills',
  'experience',
  'contact',
];

function parseLocationToRoute(): PublicRoute {
  const path = window.location.pathname.toLowerCase().replace(/\/$/, '') || '/';
  const hash = window.location.hash.toLowerCase().replace(/^#\/?/, '');
  const target = hash || (path === '/' ? '' : path.replace(/^\//, ''));

  if (target === 'projects') return 'projects';
  if (target === 'deployments') return 'deployments';
  if (target === 'skills' || target === 'competencies') return 'skills';
  if (target === 'experience') return 'experience';
  if (target === 'contact' || target === 'support') return 'contact';
  return 'overview';
}

function getSystemPrefersDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export default function App() {
  // Theme Engine (Defaults to System; supports Light & Dark toggle)
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('ian_portfolio_theme');
    if (saved === 'light' || saved === 'dark' || saved === 'system') {
      return saved;
    }
    return 'system';
  });

  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    getSystemPrefersDark()
  );

  useEffect(() => {
    if (!window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setSystemPrefersDark(e.matches);
    };
    setSystemPrefersDark(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const resolvedTheme: ResolvedTheme =
    theme === 'system' ? (systemPrefersDark ? 'dark' : 'light') : theme;

  useEffect(() => {
    const root = document.documentElement;
    if (resolvedTheme === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
    if (theme === 'system') {
      localStorage.removeItem('ian_portfolio_theme');
    } else {
      localStorage.setItem('ian_portfolio_theme', theme);
    }
  }, [theme, resolvedTheme]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const selectTheme = (mode: ThemeMode) => {
    setTheme(mode);
  };

  // Multi-Page Navigation Router
  const [currentRoute, setCurrentRoute] = useState<PublicRoute>(() => parseLocationToRoute());

  // Interactive Modals
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [selectedProjectForModal, setSelectedProjectForModal] = useState<GitHubProject | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parseLocationToRoute());
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const navigateTo = (target: string) => {
    const cleanTarget = (VALID_ROUTES.includes(target as PublicRoute)
      ? target
      : 'overview') as PublicRoute;
    setCurrentRoute(cleanTarget);
    const path = cleanTarget === 'overview' ? '/' : `/${cleanTarget}`;
    window.history.pushState(null, '', path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsAppHref = buildWhatsAppUrl(
    PERSONAL_INFO.whatsAppPhone,
    WHATSAPP_READY_LINKS[3]?.message
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-slate-100 flex flex-col selection:bg-emerald-500/30 selection:text-emerald-800 dark:selection:text-emerald-300 relative overflow-x-hidden font-sans w-full max-w-full transition-colors duration-200">
      {/* Ambient background glowing orbs */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden max-w-full">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[340px] sm:w-[500px] h-[340px] sm:h-[500px] bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute top-20 right-0 w-[260px] sm:w-[450px] h-[260px] sm:h-[450px] bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute top-80 left-0 w-[220px] sm:w-[350px] h-[220px] sm:h-[350px] bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      {/* Navbar */}
      <Navbar
        personalInfo={PERSONAL_INFO}
        currentRoute={currentRoute}
        theme={theme}
        resolvedTheme={resolvedTheme}
        onToggleTheme={toggleTheme}
        onSelectTheme={selectTheme}
        onNavigate={navigateTo}
        onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-20 min-w-0 box-border overflow-x-hidden">
        {currentRoute === 'overview' && (
          <HomePage
            personalInfo={PERSONAL_INFO}
            projects={PROJECTS}
            deployments={DEPLOYMENTS}
            onNavigate={navigateTo}
            onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
            onSelectProject={(proj) => setSelectedProjectForModal(proj)}
          />
        )}

        {currentRoute === 'projects' && (
          <ProjectsPage
            projects={PROJECTS}
            categories={PROJECT_CATEGORIES}
            onSelectProject={(proj) => setSelectedProjectForModal(proj)}
            onNavigate={navigateTo}
          />
        )}

        {currentRoute === 'deployments' && (
          <DeploymentsPage deployments={DEPLOYMENTS} onNavigate={navigateTo} />
        )}

        {currentRoute === 'skills' && (
          <SkillsPage skills={SKILLS} onNavigate={navigateTo} />
        )}

        {currentRoute === 'experience' && (
          <ExperiencePage
            personalInfo={PERSONAL_INFO}
            experiences={EXPERIENCES}
            education={EDUCATION}
            onNavigate={navigateTo}
          />
        )}

        {currentRoute === 'contact' && (
          <ContactPage
            personalInfo={PERSONAL_INFO}
            onNavigate={navigateTo}
            onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl py-12 text-slate-600 dark:text-slate-400 text-xs font-mono transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <span className="font-extrabold text-slate-900 dark:text-white text-base tracking-tight font-sans">
                  {PERSONAL_INFO.name}
                </span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                  @{PERSONAL_INFO.username || 'iankipkoechchirchir06'}
                </span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="text-xs text-slate-600 dark:text-slate-400 font-sans">
                  {PERSONAL_INFO.title}
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-xs font-sans max-w-md">
                {PERSONAL_INFO.location}. Full-Stack Web Developer building responsive, database-driven web applications.
              </p>
            </div>

            {/* Social Links & Theme Switcher */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <ThemeToggle
                theme={theme}
                resolvedTheme={resolvedTheme}
                onToggle={toggleTheme}
                onSelectTheme={selectTheme}
                variant="segmented"
              />

              <div className="flex flex-wrap items-center justify-center gap-2">
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="p-2 bg-slate-100 hover:bg-emerald-50 dark:bg-slate-900 dark:hover:bg-emerald-950/50 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 rounded-xl transition-all"
                  title="WhatsApp Direct"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedIn || 'https://www.linkedin.com/in/iankipkoechchirchir06'}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="p-2 bg-slate-100 hover:bg-blue-50 dark:bg-slate-900 dark:hover:bg-blue-950/50 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 rounded-xl transition-all"
                  title="LinkedIn (iankipkoechchirchir06)"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.github || 'https://github.com/iankipkoechchirchir06'}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="p-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700 text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white rounded-xl transition-all"
                  title="GitHub (iankipkoechchirchir06)"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Directory Bar */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigateTo('overview')}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
              >
                Overview
              </button>
              <button
                type="button"
                onClick={() => navigateTo('projects')}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => navigateTo('deployments')}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
              >
                Deployments
              </button>
              <button
                type="button"
                onClick={() => navigateTo('skills')}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
              >
                Skills
              </button>
              <button
                type="button"
                onClick={() => navigateTo('experience')}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
              >
                Experience
              </button>
              <button
                type="button"
                onClick={() => navigateTo('contact')}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
              >
                Contact
              </button>
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 dark:text-emerald-400 hover:underline font-bold"
              >
                WhatsApp Direct
              </a>
            </div>

            <div className="text-slate-500 dark:text-slate-500">
              © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Project Details Modal */}
      {selectedProjectForModal && (
        <ProjectDetailsModal
          project={selectedProjectForModal}
          isOpen={!!selectedProjectForModal}
          onClose={() => setSelectedProjectForModal(null)}
        />
      )}

      {/* WhatsApp Ready Links Modal */}
      <WhatsAppModal
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
        phoneNumber={PERSONAL_INFO.whatsAppPhone || '254143791311'}
        developerName={PERSONAL_INFO.name}
      />
    </div>
  );
}
