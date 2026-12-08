import React from 'react';
import {
  Briefcase,
  ArrowLeft,
  Award,
  MapPin,
  Calendar,
  GraduationCap,
  Languages,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { Experience, EducationItem, PersonalInfo } from '../types';
import ExperienceSection from '../components/ExperienceSection';

interface ExperiencePageProps {
  personalInfo: PersonalInfo;
  experiences: Experience[];
  education?: EducationItem[];
  onNavigate: (route: string) => void;
}

export default function ExperiencePage({
  personalInfo,
  experiences,
  education = [],
  onNavigate,
}: ExperiencePageProps) {
  return (
    <div className="space-y-10 sm:space-y-12">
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
          <span className="text-amber-600 dark:text-amber-400 font-semibold">
            Experience &amp; Education
          </span>
        </div>
      </div>

      {/* Page Header */}
      <div className="space-y-3">
        <div className="text-xs font-mono text-amber-700 dark:text-amber-400 font-semibold">
          Career Timeline · Certification · Academic Credentials
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Experience, Education &amp; Credentials
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          Full-stack web development projects, practical technology training at EldoHub Innovation &amp; Technology Centre, certifications, strengths, and references.
        </p>
      </div>

      {/* Availability Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl border border-emerald-500/20 shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              {personalInfo.location} · Full-Stack Web Development
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              {personalInfo.certification}
            </div>
          </div>
        </div>

        <div className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold shrink-0">
          On-site · Hybrid · Global Remote
        </div>
      </div>

      {/* Main Experience Component */}
      <ExperienceSection experiences={experiences} />

      {/* Education & Certification Section */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800/80 space-y-6">
        <div>
          <div className="text-xs font-mono text-amber-700 dark:text-amber-400 font-semibold mb-1">
            Academic &amp; Certification Records
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Education &amp; Qualifications
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Certifications, training programs, and academic foundations.
          </p>
        </div>

        {education.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-2">
            <GraduationCap className="w-10 h-10 text-slate-400 dark:text-slate-600 mx-auto" />
            <p className="text-sm text-slate-600 dark:text-slate-400">
              No education records listed yet. Edit <code className="font-mono text-amber-600 dark:text-amber-400">src/data/education.ts</code> to add entries.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {education.map((item) => (
              <div
                key={item.id}
                className="p-5 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 rounded-2xl transition-all space-y-4 group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start space-x-3 min-w-0">
                    <div className="p-2.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl border border-amber-500/20 shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors">
                        {item.institution}
                      </h3>
                      <div className="text-xs text-slate-600 dark:text-slate-300 font-medium mt-0.5">
                        {item.degree} {item.fieldOfStudy ? `· ${item.fieldOfStudy}` : ''}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400 pt-1">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                    <span>
                      {item.startYear} – {item.endYear || (item.isCurrent ? 'Present' : '')}
                    </span>
                  </div>
                  {item.location && (
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                      <span>{item.location}</span>
                    </div>
                  )}
                  {item.grade && (
                    <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-semibold">
                      <Award className="w-3.5 h-3.5" />
                      <span>{item.grade}</span>
                    </div>
                  )}
                </div>

                {item.description && (
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
                    {item.description}
                  </p>
                )}

                {item.activities && (
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 font-sans bg-slate-50 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800/60">
                    <span className="font-semibold text-slate-800 dark:text-slate-300">
                      Focus Areas:{' '}
                    </span>
                    {item.activities}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Core Strengths, Languages & References from CV */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {personalInfo.coreStrengths && personalInfo.coreStrengths.length > 0 && (
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" />
              <span>Core Strengths</span>
            </div>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {personalInfo.coreStrengths.map((strength) => (
                <li key={strength} className="flex items-center gap-2 text-xs sm:text-sm">
                  <span className="text-emerald-600 dark:text-emerald-400 font-mono">·</span>
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {personalInfo.languages && personalInfo.languages.length > 0 && (
          <div className="lg:col-span-3 p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wider">
              <Languages className="w-4 h-4" />
              <span>Languages</span>
            </div>
            <div className="space-y-3">
              {personalInfo.languages.map((lang) => (
                <div key={lang.name} className="pb-2 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {lang.name}
                  </div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {lang.proficiency}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {personalInfo.references && personalInfo.references.length > 0 && (
          <div className="lg:col-span-4 p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
              <Users className="w-4 h-4" />
              <span>References</span>
            </div>
            <div className="space-y-3">
              {personalInfo.references.map((ref) => (
                <div key={ref.name} className="pb-3 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {ref.name}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                    {ref.role}
                  </div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                    {ref.contact}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
