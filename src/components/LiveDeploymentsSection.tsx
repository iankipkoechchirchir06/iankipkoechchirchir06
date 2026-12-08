import React from 'react';
import { Globe, ExternalLink } from 'lucide-react';
import { LiveDeployment } from '../types';
import { motion } from 'motion/react';

interface LiveDeploymentsProps {
  deployments: LiveDeployment[];
}

export default function LiveDeploymentsSection({ deployments }: LiveDeploymentsProps) {
  return (
    <section id="live-deployments" className="space-y-6 scroll-mt-24 w-full min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-teal-600 dark:text-teal-400 text-xs font-mono font-bold tracking-widest uppercase mb-1">
            <Globe className="w-3.5 h-3.5" />
            <span>Production Infrastructure</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
            Live Client Deployments
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl font-sans">
            Websites, platforms, and production applications deployed online.
          </p>
        </div>
      </div>

      {deployments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full min-w-0">
          {deployments.map((dep, index) => (
            <motion.div
              key={dep.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.08 }}
              className="group relative bg-white dark:bg-slate-900/40 hover:bg-slate-50 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800/80 hover:border-teal-500/40 rounded-2xl p-4 sm:p-5 transition-all flex flex-col justify-between shadow-sm hover:shadow-xl hover:shadow-teal-500/5 dark:shadow-none backdrop-blur-sm min-w-0 w-full"
            >
              <div className="space-y-3 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 bg-teal-500/10 px-2.5 py-0.5 rounded-full border border-teal-500/20 truncate">
                    {dep.badge}
                  </span>

                  <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-semibold shrink-0">
                    Live System
                  </span>
                </div>

                <div className="min-w-0">
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors font-sans flex items-center justify-between gap-2">
                    <span className="truncate">{dep.name}</span>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors shrink-0" />
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-sans mt-0.5 truncate">
                    {dep.type}
                  </p>
                </div>

                <div className="p-2.5 bg-slate-50 dark:bg-slate-950/60 rounded-xl border border-slate-200 dark:border-slate-800/60 text-[11px] font-mono text-slate-700 dark:text-slate-300 break-words">
                  <span className="text-slate-400 dark:text-slate-500">Tech: </span>
                  {dep.tech}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between gap-2 min-w-0">
                <span className="text-[11px] font-mono text-slate-500 truncate min-w-0 flex-1">
                  {dep.url.replace(/^https?:\/\//, '')}
                </span>
                <a
                  href={dep.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="px-3 py-1 bg-teal-50 dark:bg-teal-500/10 hover:bg-teal-500 text-teal-700 dark:text-teal-400 hover:text-white dark:hover:text-slate-950 border border-teal-200 dark:border-teal-500/20 rounded-lg text-xs font-bold font-sans transition-all flex items-center gap-1 shrink-0 whitespace-nowrap"
                >
                  <span>Launch App</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center space-y-2 bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            No live deployments listed yet
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Add your deployment records inside <code className="font-mono text-teal-600 dark:text-teal-400">src/data/deployments.ts</code> to display them here.
          </p>
        </div>
      )}
    </section>
  );
}
