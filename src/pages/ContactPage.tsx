import React, { useState } from 'react';
import {
  Mail,
  ArrowLeft,
  MessageCircle,
  MapPin,
  Send,
  Copy,
  Check,
  CheckCircle2,
  Linkedin,
  Github,
} from 'lucide-react';
import { PersonalInfo } from '../types';
import { WHATSAPP_READY_LINKS, buildWhatsAppUrl } from '../data/profile';
import WhatsAppQRCode from '../components/WhatsAppQRCode';
import WhatsAppReadyPicker from '../components/WhatsAppReadyPicker';

interface ContactPageProps {
  personalInfo: PersonalInfo;
  onNavigate: (route: string) => void;
  onOpenWhatsApp: () => void;
}

export default function ContactPage({
  personalInfo,
  onNavigate,
}: ContactPageProps) {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactStatus, setContactStatus] = useState<'idle' | 'success'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const whatsAppNumber = (personalInfo.whatsAppPhone || '254143791311').replace(/[^0-9]/g, '');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${contactName}`);
    const body = encodeURIComponent(
      `From: ${contactName} (${contactEmail})\n\nMessage:\n${contactMessage}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setContactStatus('success');
    setContactName('');
    setContactEmail('');
    setContactMessage('');
    setTimeout(() => setContactStatus('idle'), 5000);
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Breadcrumb & Navigation Top */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-4">
        <div className="flex items-center space-x-2 text-xs font-mono text-slate-500 dark:text-slate-400">
          <button
            onClick={() => onNavigate('overview')}
            className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Overview</span>
          </button>
          <span>/</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Contact &amp; WhatsApp</span>
        </div>

        <a
          href={buildWhatsAppUrl(whatsAppNumber)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-bold hover:underline flex items-center gap-1.5"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>+{whatsAppNumber} on WhatsApp</span>
        </a>
      </div>

      {/* Page Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-mono font-bold">
          <MessageCircle className="w-3.5 h-3.5" />
          <span>DIRECT CONNECTION VIA WHATSAPP &amp; EMAIL</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Connect on WhatsApp or Email
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          Pick a ready-made WhatsApp link with pre-filled message text to start chatting right away, scan the WhatsApp QR code, or prepare an email inquiry.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Ready WhatsApp Links with Pre-Filled Text */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm dark:shadow-none">
            <div className="border-b border-slate-200 dark:border-slate-800/80 pb-4">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold uppercase">
                <MessageCircle className="w-4 h-4" />
                <span>Instant WhatsApp Chat</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                Select a Topic to Message Directly
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Pick a topic from the dropdown to show its ready link and pre-filled message.
              </p>
            </div>

            <WhatsAppReadyPicker whatsAppNumber={whatsAppNumber} />
          </div>

          {/* Email & Direct Mail Card */}
          <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-5 sm:p-6 space-y-5 shadow-sm dark:shadow-none">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800/80 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Send an Email</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {personalInfo.email}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3 py-1.5 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Copy email to clipboard"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-600 dark:text-slate-400">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-emerald-500 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 transition-colors outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-600 dark:text-slate-400">Your Email</label>
                  <input
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-emerald-500 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 transition-colors outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-600 dark:text-slate-400">Message / Project Scope</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your project, timeline, or opportunity..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-emerald-500 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 transition-colors outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Open Email Client</span>
                </button>

                {contactStatus === 'success' && (
                  <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1 animate-in fade-in">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Opened mail client!</span>
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Interactive QR Code & Socials */}
        <div className="lg:col-span-6 space-y-6">
          <WhatsAppQRCode
            phoneNumber={whatsAppNumber}
            developerName={personalInfo.name || 'Ian Kipkoech'}
          />

          {/* Social Channels Directory */}
          <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-5 space-y-3 shadow-sm dark:shadow-none">
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">
              Social Channels &amp; Work Availability
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <a
                href={buildWhatsAppUrl(whatsAppNumber, WHATSAPP_READY_LINKS[3]?.message)}
                target="_blank"
                rel="noreferrer noopener"
                className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 rounded-xl flex items-center gap-2 group transition-all"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">WhatsApp</div>
                  <div className="text-[10px] font-mono text-slate-500 truncate">+{whatsAppNumber}</div>
                </div>
              </a>

              <a
                href={personalInfo.linkedIn || 'https://www.linkedin.com/in/iankipkoechchirchir06'}
                target="_blank"
                rel="noreferrer noopener"
                className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 rounded-xl flex items-center gap-2 group transition-all"
              >
                <Linkedin className="w-4 h-4 text-blue-500 dark:text-blue-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">LinkedIn</div>
                  <div className="text-[10px] font-mono text-slate-500 truncate">@iankipkoechchirchir06</div>
                </div>
              </a>

              <a
                href={personalInfo.github || 'https://github.com/iankipkoechchirchir06'}
                target="_blank"
                rel="noreferrer noopener"
                className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700 rounded-xl flex items-center gap-2 group transition-all"
              >
                <Github className="w-4 h-4 text-slate-900 dark:text-white shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">GitHub</div>
                  <div className="text-[10px] font-mono text-slate-500 truncate">@iankipkoechchirchir06</div>
                </div>
              </a>

              <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center gap-2 sm:col-span-3">
                <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 truncate">
                    {personalInfo.location}
                  </div>
                  <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                    On-site: Nairobi &amp; Eldoret · Hybrid: Kenya · Remote: Global
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
