import React, { useState } from 'react';
import { ShieldCheck, Code2, Database, Cloud, Cpu, Network, Star } from 'lucide-react';
import { Skill } from '../types';
import { motion } from 'motion/react';

interface SkillsSectionProps {
  skills: Skill[];
}

const CATEGORY_TABS = [
  { id: 'all', name: 'All Competencies', icon: ShieldCheck },
  { id: 'frontend', name: 'Frontend Web', icon: Code2 },
  { id: 'backend', name: 'Backend & APIs', icon: Database },
  { id: 'database', name: 'Databases & SQL', icon: Database },
  { id: 'devops', name: 'Tools & Deployment', icon: Cloud },
  { id: 'systems', name: 'Design, UI/UX & IT', icon: Network },
];

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const [activeTab, setActiveTab] = useState('all');

  const filteredSkills =
    activeTab === 'all'
      ? skills
      : skills.filter((s) => s.category.toLowerCase() === activeTab.toLowerCase());

  return (
    <section id="skills" className="space-y-6 scroll-mt-24 w-full min-w-0">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 text-xs font-mono font-bold tracking-widest uppercase mb-1">
            <Cpu className="w-3.5 h-3.5" />
            <span>Mastery &amp; Engineering</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
            Technical Competencies &amp; Skill Matrix
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl font-sans">
            Core technologies across modern web frontends, Node.js/Express REST APIs, relational SQL databases, and deployment.
          </p>
        </div>
      </div>

      {/* Categories Tab Selector */}
      <div className="flex items-center gap-1.5 bg-white dark:bg-slate-950/60 p-1.5 border border-slate-200 dark:border-slate-800/80 rounded-2xl overflow-x-auto no-scrollbar w-full min-w-0 shadow-sm dark:shadow-none">
        {CATEGORY_TABS.map((tab) => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all whitespace-nowrap shrink-0 ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20 font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Grid of skills */}
      {filteredSkills.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 w-full min-w-0">
          {filteredSkills.map((skill, index) => {
            const ratingValue = skill.rating || 5;

            return (
              <motion.div
                key={skill.name + index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.03 }}
                className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700/80 rounded-2xl p-4 sm:p-4.5 flex flex-col justify-between group hover:bg-slate-50 dark:hover:bg-slate-900/80 transition-all shadow-sm hover:shadow-md dark:shadow-none min-w-0 w-full"
              >
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2 min-w-0">
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors font-sans truncate min-w-0">
                      {skill.name}
                    </span>

                    <div className="flex items-center space-x-0.5 shrink-0">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-3.5 h-3.5 ${
                            star <= ratingValue
                              ? 'text-amber-500 dark:text-amber-400 fill-amber-400'
                              : 'text-slate-300 dark:text-slate-700 fill-slate-200 dark:fill-slate-800'
                          }`}
                        />
                      ))}
                      <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 font-bold ml-1">
                        {ratingValue}.0
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span>Proficiency</span>
                      <span className="text-blue-600 dark:text-blue-400 font-bold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-950 rounded-full overflow-hidden p-[1px] border border-slate-200 dark:border-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-blue-500 via-teal-400 to-emerald-400 rounded-full"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 pt-2.5 border-t border-slate-200 dark:border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-slate-500 uppercase min-w-0">
                  <span className="text-slate-600 dark:text-slate-400 truncate">
                    {skill.yearsOfExperience || '1+ yr exp'}
                  </span>
                  <span className="bg-slate-100 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800 capitalize shrink-0 ml-2 text-slate-700 dark:text-slate-300 font-semibold">
                    {skill.category}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="py-12 text-center space-y-2 bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            No skills listed yet
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Add your skill entries inside <code className="font-mono text-blue-600 dark:text-blue-400">src/data/skills.ts</code> to display them here.
          </p>
        </div>
      )}
    </section>
  );
}
