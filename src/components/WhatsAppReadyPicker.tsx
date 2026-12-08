import React, { useState } from 'react';
import { MessageCircle, ChevronDown, Copy, Check, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_READY_LINKS, buildWhatsAppUrl } from '../data/profile';
import { WhatsAppReadyLink } from '../types';

interface WhatsAppReadyPickerProps {
  whatsAppNumber: string;
  selectedId?: string;
  onSelectChange?: (item: WhatsAppReadyLink) => void;
  compact?: boolean;
}

export default function WhatsAppReadyPicker({
  whatsAppNumber,
  selectedId: controlledSelectedId,
  onSelectChange,
  compact = false,
}: WhatsAppReadyPickerProps) {
  const [internalSelectedId, setInternalSelectedId] = useState(
    WHATSAPP_READY_LINKS[0]?.id || 'project-inquiry'
  );
  const [copied, setCopied] = useState(false);

  const activeId = controlledSelectedId ?? internalSelectedId;
  const selectedLink =
    WHATSAPP_READY_LINKS.find((item) => item.id === activeId) || WHATSAPP_READY_LINKS[0];

  if (!selectedLink) return null;

  const whatsAppUrl = buildWhatsAppUrl(whatsAppNumber, selectedLink.message);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextId = e.target.value;
    setInternalSelectedId(nextId);
    setCopied(false);
    const nextItem = WHATSAPP_READY_LINKS.find((item) => item.id === nextId);
    if (nextItem && onSelectChange) {
      onSelectChange(nextItem);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsAppUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="space-y-4">
      {/* Dropdown Selector */}
      <div className="space-y-1.5">
        <label
          htmlFor={compact ? 'whatsapp-topic-modal' : 'whatsapp-topic-select'}
          className="block text-xs font-mono font-semibold text-slate-600 dark:text-slate-400"
        >
          Choose Conversation Topic
        </label>
        <div className="relative">
          <select
            id={compact ? 'whatsapp-topic-modal' : 'whatsapp-topic-select'}
            value={selectedLink.id}
            onChange={handleChange}
            className="w-full appearance-none pl-4 pr-10 py-3 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 hover:border-emerald-500/60 focus:border-emerald-500 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 dark:text-white outline-none transition-colors cursor-pointer"
          >
            {WHATSAPP_READY_LINKS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Selected Topic Only */}
      <div
        className={`${
          compact ? 'p-4' : 'p-5 sm:p-6'
        } rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4`}
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
              {selectedLink.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {selectedLink.description}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 rounded-xl text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1.5 shrink-0 self-start cursor-pointer transition-colors"
            title="Copy WhatsApp link"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300 italic leading-relaxed">
          &ldquo;{selectedLink.message}&rdquo;
        </div>

        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Open Selected Chat on WhatsApp</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
