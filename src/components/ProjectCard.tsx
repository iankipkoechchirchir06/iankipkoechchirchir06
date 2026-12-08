import React from 'react';
import { GitHubProject } from '../types';
import { Github, ExternalLink, ArrowUpRight, Code2, Tag } from 'lucide-react';
import { motion } from 'motion/react';

interface ProjectCardProps {
  key?: React.Key;
  project: GitHubProject;
  onSelect?: (project: GitHubProject) => void;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: 'bg-blue-400',
  JavaScript: 'bg-yellow-400',
  Python: 'bg-indigo-400',
  Rust: 'bg-orange-400',
  Go: 'bg-cyan-400',
  HTML: 'bg-amber-400',
  CSS: 'bg-indigo-400',
  Shell: 'bg-emerald-400',
};

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const langColor = LANGUAGE_COLORS[project.language] || 'bg-slate-400';
  const categoriesList = project.categories || (project.category ? [project.category] : []);
  const projectSkills = project.skills || [];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      onClick={() => onSelect && onSelect(project)}
      className="group relative flex flex-col justify-between h-full bg-white dark:bg-slate-900/50 hover:bg-slate-50 dark:hover:bg-slate-900/90 border border-slate-200 dark:border-slate-800/80 hover:border-emerald-500/40 rounded-2xl p-5 transition-all duration-300 text-slate-900 dark:text-slate-100 shadow-md hover:shadow-xl hover:shadow-emerald-500/5 dark:shadow-none cursor-pointer backdrop-blur-sm overflow-hidden"
    >
      <div className="space-y-4">
        {/* Cover Preview Image */}
        {project.imageUrl ? (
          <div className="relative w-full h-44 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/60 mb-2">
            <img
              src={project.imageUrl}
              alt={project.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none" />

            <div className="absolute bottom-2.5 left-3 flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-white/95 dark:bg-slate-950/90 backdrop-blur-md rounded-md border border-slate-200 dark:border-slate-800 text-[10px] font-mono text-slate-800 dark:text-slate-300 shadow-sm">
                <span className={`w-1.5 h-1.5 rounded-full ${langColor}`} />
                <span>{project.language}</span>
              </div>
              {project.isOpenSource !== false && (
                <div className="px-2 py-0.5 bg-emerald-950/85 backdrop-blur-md rounded-md border border-emerald-500/30 text-[9px] font-mono text-emerald-300 font-bold">
                  Open Source
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="relative w-full h-28 rounded-xl overflow-hidden bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 border border-slate-200 dark:border-slate-800/80 p-4 flex flex-col justify-between mb-2">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <Code2 className="w-4 h-4" />
              </div>
              {project.isOpenSource !== false && (
                <span className="text-[9px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
                  Open Source
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-600 dark:text-slate-400">
              <span className={`w-1.5 h-1.5 rounded-full ${langColor}`} />
              <span>{project.language}</span>
            </div>
          </div>
        )}

        {/* Categories */}
        <div className="flex flex-wrap gap-1 items-center">
          {categoriesList.slice(0, 3).map((cat, i) => (
            <span
              key={cat + i}
              className="text-[9px] font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 uppercase"
            >
              {cat}
            </span>
          ))}
          {project.isFeatured && (
            <span className="text-[9px] font-mono font-bold text-amber-700 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20 uppercase">
              Featured
            </span>
          )}
        </div>

        {/* Project Name and Description */}
        <div className="space-y-1.5">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors font-sans flex items-center justify-between">
            <span>{project.name}</span>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors shrink-0" />
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 font-sans leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Associated Skills Chips */}
        {projectSkills.length > 0 && (
          <div className="space-y-1 pt-1">
            <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500 uppercase tracking-wider">
              <Tag className="w-3 h-3 text-cyan-600 dark:text-cyan-400" />
              <span>Skills:</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {projectSkills.map((sk, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-mono text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800/40 px-2 py-0.5 rounded-md"
                >
                  {sk}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {project.techStack.map((tech, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono text-slate-700 dark:text-slate-400 bg-slate-100 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 px-2 py-0.5 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer: Metrics & Links */}
      <div
        className="mt-5 pt-3.5 border-t border-slate-200 dark:border-slate-800/70 flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center space-x-2">
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {project.language}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="p-1.5 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 bg-slate-100 hover:bg-slate-200 dark:bg-slate-950 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg transition-colors"
              title="GitHub Repository"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="px-2.5 py-1 text-[11px] font-sans font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 border border-emerald-300 dark:border-emerald-500/30 rounded-lg flex items-center space-x-1 transition-colors"
              title="View Project"
            >
              <span>View Project</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
