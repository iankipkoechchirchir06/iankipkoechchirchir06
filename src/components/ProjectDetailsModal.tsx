import React from 'react';
import {
  X,
  Github,
  ExternalLink,
  Code2,
  CheckCircle2,
  Clock,
  BookOpen,
} from 'lucide-react';
import { GitHubProject } from '../types';

interface ProjectDetailsModalProps {
  project: GitHubProject | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectDetailsModal({
  project,
  isOpen,
  onClose,
}: ProjectDetailsModalProps) {
  const { wordCount, readingTimeLabel } = React.useMemo(() => {
    if (!project) return { wordCount: 0, readingTimeLabel: '< 1 min read' };
    const textToAnalyze = [
      project.description || '',
      ...(project.highlights || []),
      ...(project.techStack || []),
    ].join(' ');

    const words = textToAnalyze.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    const label = words < 60 ? '< 1 min read' : `${minutes} min read`;
    return { wordCount: words, readingTimeLabel: label };
  }, [project]);

  if (!isOpen || !project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with cover */}
        <div className="relative h-48 sm:h-56 bg-slate-900 overflow-hidden shrink-0 border-b border-slate-200 dark:border-slate-800">
          {project.imageUrl ? (
            <img
              src={project.imageUrl}
              alt={project.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-90"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-tr from-slate-900 via-slate-800 to-emerald-950/40 flex items-center justify-center">
              <Code2 className="w-16 h-16 text-slate-500" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-slate-950/80 hover:bg-slate-800 border border-slate-700/60 rounded-xl text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Close project details"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
            <div>
              <div className="flex flex-wrap gap-1.5 mb-1.5">
                {(project.categories || [project.category || 'fullstack']).map((cat, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/20 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-emerald-500/30"
                  >
                    {cat}
                  </span>
                ))}
                {project.isFeatured && (
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300 bg-amber-500/20 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-amber-500/30">
                    Featured
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white font-sans tracking-tight">
                {project.name}
              </h2>
            </div>
          </div>
        </div>

        {/* Scrollable details */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl">

            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-200">
                  {project.language}
                </div>
                <div className="text-[9px] font-mono text-slate-500 uppercase">Primary Tech</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-200">
                  {readingTimeLabel}
                </div>
                <div className="text-[9px] font-mono text-slate-500 uppercase">
                  Read Time ({wordCount}w)
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                Project Architecture &amp; Overview
              </h3>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/40 px-2.5 py-0.5 rounded-full border border-cyan-200 dark:border-cyan-500/30">
                <BookOpen className="w-3 h-3 text-cyan-600 dark:text-cyan-400" />
                <span>Est. {readingTimeLabel}</span>
              </span>
            </div>
            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed font-sans">
              {project.description}
            </p>
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                Key Technical Highlights
              </h3>
              <div className="space-y-2">
                {project.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/40 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800/60"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2.5">
            <h3 className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
              Technologies &amp; Toolchain
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="text-[11px] font-mono text-slate-500">Engineered by Ian Kipkoech Chirchir</div>
          <div className="flex items-center gap-2.5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white bg-slate-200 hover:bg-slate-300 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-800 rounded-xl flex items-center gap-1.5 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Repository</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="px-4 py-2 text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl flex items-center gap-1.5 transition-all shadow-md shadow-emerald-500/20"
              >
                <span>View Project</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
