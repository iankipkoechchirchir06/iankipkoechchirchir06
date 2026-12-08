import React from 'react';
import { Globe, ArrowLeft, Server, ShieldCheck, Zap } from 'lucide-react';
import { LiveDeployment } from '../types';
import LiveDeploymentsSection from '../components/LiveDeploymentsSection';

interface DeploymentsPageProps {
  deployments: LiveDeployment[];
  onNavigate: (route: string) => void;
}

export default function DeploymentsPage({
  deployments,
  onNavigate,
}: DeploymentsPageProps) {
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
          <span className="text-teal-600 dark:text-teal-400 font-semibold">Live Deployments</span>
        </div>
      </div>

      {/* Page Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-700 dark:text-teal-400 text-xs font-mono font-bold">
          <Globe className="w-3.5 h-3.5" />
          <span>PRODUCTION INFRASTRUCTURE &amp; ACTIVE SITES</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Live Client Deployments &amp; Systems
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          Active production instances engineered and maintained by Ian Kipkoech, optimized for speed and reliability.
        </p>
      </div>

      {/* Global Infrastructure Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 p-4 sm:p-5 rounded-2xl backdrop-blur-xl shadow-sm dark:shadow-none">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <div className="text-base font-mono font-extrabold text-slate-900 dark:text-white">99.98%</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Average Uptime</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 rounded-xl">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <div className="text-base font-mono font-extrabold text-slate-900 dark:text-white">Global Edge</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">CDN Acceleration</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 rounded-xl">
            <Server className="w-5 h-5" />
          </div>
          <div>
            <div className="text-base font-mono font-extrabold text-slate-900 dark:text-white">&lt; 120ms</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Fast Response</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 rounded-xl">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-base font-mono font-extrabold text-slate-900 dark:text-white">HTTPS</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">SSL Encrypted</div>
          </div>
        </div>
      </div>

      {/* Main Deployments Component */}
      <LiveDeploymentsSection deployments={deployments} />
    </div>
  );
}
