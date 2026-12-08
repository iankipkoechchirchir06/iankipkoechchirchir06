import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { Experience } from '../types';
import { motion } from 'motion/react';

interface ExperienceSectionProps {
  experiences: Experience[];
}

export default function ExperienceSection({ experiences }: ExperienceSectionProps) {
  return (
    <section id="experience" className="space-y-6 scroll-mt-24 w-full min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 text-xs font-mono font-bold tracking-widest uppercase mb-1">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Progression</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
            Work History &amp; Milestones
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl font-sans">
            Roles, engineering contributions, and systems shipped across client contracts and product teams.
          </p>
        </div>
      </div>

      {experiences.length > 0 ? (
        <div className="space-y-4 relative before:absolute before:inset-0 before:left-3 sm:before:left-6 before:w-0.5 before:bg-gradient-to-b before:from-emerald-500/40 before:via-slate-300 dark:before:via-slate-800 before:to-slate-200/10 dark:before:to-slate-900/10 w-full min-w-0">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role + index}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="relative pl-7 sm:pl-14 group min-w-0 w-full"
            >
              <div className="absolute left-3 sm:left-6 top-5 -translate-x-1/2 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-white dark:bg-slate-950 border-2 border-emerald-500 dark:border-emerald-400 group-hover:bg-emerald-500 transition-colors shadow-md shadow-emerald-500/20" />

              <div className="bg-white dark:bg-slate-900/40 hover:bg-slate-50 dark:hover:bg-slate-900/80 border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 rounded-2xl p-4 sm:p-6 transition-all space-y-3.5 sm:space-y-4 backdrop-blur-sm shadow-sm hover:shadow-md dark:shadow-none min-w-0 w-full">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800/80 pb-3.5 sm:pb-4 min-w-0">
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-sans group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors truncate">
                      {exp.role}
                    </h3>
                    <div className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 font-sans mt-0.5 truncate">
                      {exp.company}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                      <span>{exp.period}</span>
                    </span>
                    {exp.location && (
                      <span className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                        <span>{exp.location}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  {exp.description.map((bullet, bIdx) => (
                    <div
                      key={bIdx}
                      className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-sans leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400/80 shrink-0 mt-0.5" />
                      <span className="break-words">{bullet}</span>
                    </div>
                  ))}
                </div>

                {exp.skills && exp.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1 sm:pt-2">
                    {exp.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[10px] font-mono font-medium text-slate-700 dark:text-slate-400 bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center space-y-2 bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            No career timeline entries listed yet
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Add your experience items inside <code className="font-mono text-amber-600 dark:text-amber-400">src/data/experience.ts</code> to display them here.
          </p>
        </div>
      )}
    </section>
  );
}
