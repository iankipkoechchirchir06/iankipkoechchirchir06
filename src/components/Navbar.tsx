import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  Github,
  Linkedin,
  Menu,
  X,
  Layers,
  Briefcase,
  Wrench,
  Globe,
  Home,
  ChevronRight,
} from 'lucide-react';
import { PersonalInfo } from '../types';
import { getAvatarShapeStyle } from '../utils/avatarShape';
import { WHATSAPP_READY_LINKS, buildWhatsAppUrl } from '../data/profile';
import ThemeToggle, { ThemeMode, ResolvedTheme } from './ThemeToggle';

interface NavbarProps {
  personalInfo: PersonalInfo;
  currentRoute: string;
  theme: ThemeMode;
  resolvedTheme: ResolvedTheme;
  onToggleTheme: () => void;
  onSelectTheme: (mode: ThemeMode) => void;
  onNavigate: (route: string) => void;
  onOpenWhatsApp: () => void;
}

export default function Navbar({
  personalInfo,
  currentRoute,
  theme,
  resolvedTheme,
  onToggleTheme,
  onSelectTheme,
  onNavigate,
  onOpenWhatsApp,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const username = personalInfo.username || 'iankipkoechchirchir06';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Overview', route: 'overview', href: '/', desc: 'Profile & featured highlights', icon: Home },
    { label: 'Projects', route: 'projects', href: '/projects', desc: 'Repositories & builds', icon: Layers },
    { label: 'Deployments', route: 'deployments', href: '/deployments', desc: 'Live production sites', icon: Globe },
    { label: 'Skills', route: 'skills', href: '/skills', desc: 'Tech stack & matrix', icon: Wrench },
    { label: 'Experience', route: 'experience', href: '/experience', desc: 'Career & education', icon: Briefcase },
    { label: 'Contact', route: 'contact', href: '/contact', desc: 'WhatsApp links & email', icon: MessageCircle },
  ];

  const whatsAppHref = buildWhatsAppUrl(
    personalInfo.whatsAppPhone,
    WHATSAPP_READY_LINKS[3]?.message
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        isScrolled || mobileMenuOpen
          ? 'py-3 bg-white/95 dark:bg-[#030712]/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800/80 shadow-sm dark:shadow-black/20'
          : 'py-4 bg-white/75 dark:bg-[#030712]/70 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Mark + Username Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigate('overview');
          }}
          className="flex items-center gap-2.5 group cursor-pointer shrink-0 min-w-0"
          aria-label={`${personalInfo.name} (@${username})`}
        >
          <div
            style={getAvatarShapeStyle(personalInfo.avatarShape)}
            className="w-8 h-8 sm:w-9 sm:h-9 bg-slate-950 border border-emerald-500/50 flex items-center justify-center font-mono font-extrabold text-xs text-emerald-400 overflow-hidden shrink-0 shadow-xs"
          >
            {personalInfo.avatarUrl ? (
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              'IK'
            )}
          </div>

          <span className="text-sm sm:text-base font-extrabold font-sans tracking-tight text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0">
            Ian Chirchir
          </span>
        </a>

        {/* Zone 2: Clean Typographic Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {navLinks.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-xs font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-emerald-600 dark:bg-emerald-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Switcher, Primary WhatsApp CTA & Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle
            theme={theme}
            resolvedTheme={resolvedTheme}
            onToggle={onToggleTheme}
            onSelectTheme={onSelectTheme}
            variant="pill"
            className="hidden sm:flex"
          />
          <ThemeToggle
            theme={theme}
            resolvedTheme={resolvedTheme}
            onToggle={onToggleTheme}
            onSelectTheme={onSelectTheme}
            variant="compact"
            className="sm:hidden"
          />

          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </button>

          {/* Hamburger Menu Button on Small/Medium Devices */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden min-h-[40px] min-w-[40px] flex items-center justify-center p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 rounded-xl text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 top-[63px] bg-black/50 backdrop-blur-xs z-30"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-navigation-menu"
            className="lg:hidden relative z-40 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-4 py-5 space-y-4 shadow-2xl max-h-[calc(100vh-70px)] overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {personalInfo.name}
                </div>
                <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 truncate">
                  @{username}
                </div>
              </div>
              <ThemeToggle
                theme={theme}
                resolvedTheme={resolvedTheme}
                onToggle={onToggleTheme}
                onSelectTheme={onSelectTheme}
                variant="segmented"
              />
            </div>

            <nav aria-label="Mobile navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = currentRoute === link.route;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      onNavigate(link.route);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between px-3.5 py-3 rounded-xl transition-colors min-h-[48px] ${
                      isActive
                        ? 'bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 font-semibold border border-emerald-500/40'
                        : 'bg-slate-50 dark:bg-slate-900/60 text-slate-800 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 border border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500'
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">{link.label}</div>
                        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                          {link.desc}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWhatsApp();
              }}
              className="w-full py-3 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Ready Links</span>
            </button>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-2">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noreferrer noopener"
                className="p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-center gap-1.5 min-h-[44px] text-xs font-mono text-slate-700 dark:text-slate-300"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>WhatsApp</span>
              </a>
              <a
                href={personalInfo.github || `https://github.com/${username}`}
                target="_blank"
                rel="noreferrer noopener"
                className="p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-center gap-1.5 min-h-[44px] text-xs font-mono text-slate-700 dark:text-slate-300"
                title={`GitHub (@${username})`}
              >
                <Github className="w-4 h-4 text-slate-900 dark:text-white" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedIn || `https://www.linkedin.com/in/${username}`}
                target="_blank"
                rel="noreferrer noopener"
                className="p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-center gap-1.5 min-h-[44px] text-xs font-mono text-slate-700 dark:text-slate-300"
                title={`LinkedIn (@${username})`}
              >
                <Linkedin className="w-4 h-4 text-blue-500" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
