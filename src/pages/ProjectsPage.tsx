import React, { useState, useMemo } from 'react';
import { Search, Layers, ArrowLeft, X } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { GitHubProject } from '../types';
import ProjectCard from '../components/ProjectCard';

interface ProjectsPageProps {
  projects: GitHubProject[];
  categories: string[];
  onSelectProject: (project: GitHubProject) => void;
  onNavigate: (route: string) => void;
}

export default function ProjectsPage({
  projects,
  categories,
  onSelectProject,
  onNavigate,
}: ProjectsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchSearch) return false;
      if (activeCategory === 'all') return true;

      const cats = (p.categories || [p.category || '']).map((c) => c.toLowerCase());
      return cats.includes(activeCategory.toLowerCase());
    });
  }, [projects, searchQuery, activeCategory]);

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
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
            Projects Showcase
          </span>
        </div>
      </div>

      {/* Page Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-mono font-bold">
          <Layers className="w-3.5 h-3.5" />
          <span>PORTFOLIO CODEBASE DIRECTORY</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Featured Projects &amp; Architecture
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          Full-stack web applications, REST APIs, and responsive frontend repositories built by Ian Kipkoech Chirchir.
        </p>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="space-y-4 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 p-4 sm:p-5 rounded-2xl backdrop-blur-xl shadow-sm dark:shadow-none">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search projects by name, keyword, or technology (e.g. React, TypeScript, Node)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 focus:border-emerald-500 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 transition-all outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 p-1 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400 shrink-0">
            <span>Showing:</span>
            <span className="font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              {filteredProjects.length} of {projects.length}
            </span>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all shrink-0 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm shadow-emerald-500/20'
                : 'bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800'
            }`}
          >
            All Categories ({projects.length})
          </button>
          {categories
            .filter((c) => c.toLowerCase() !== 'all')
            .map((cat) => {
              const count = projects.filter((p) => {
                const cats = (p.categories || [p.category || '']).map((c) => c.toLowerCase());
                return cats.includes(cat.toLowerCase());
              }).length;

              return (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono capitalize transition-all shrink-0 cursor-pointer ${
                    activeCategory.toLowerCase() === cat.toLowerCase()
                      ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm shadow-emerald-500/20'
                      : 'bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="py-16 text-center space-y-4 bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-8">
          <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center mx-auto text-slate-400 dark:text-slate-500 shadow-sm">
            <Search className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {projects.length === 0 ? 'No projects listed yet' : 'No matching projects found'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              {projects.length === 0
                ? 'Add your project objects inside src/data/projects.ts to display them here.'
                : `No matching repositories found for "${searchQuery}" in the "${activeCategory}" category.`}
            </p>
          </div>
          {projects.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-mono rounded-xl transition-colors cursor-pointer"
            >
              Clear Filters &amp; Search
            </button>
          )}
        </div>
      )}
    </div>
  );
}
