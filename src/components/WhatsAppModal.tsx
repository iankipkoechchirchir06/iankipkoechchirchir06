import React, { useState } from 'react';
import { X, MessageCircle, ExternalLink } from 'lucide-react';
import { WHATSAPP_READY_LINKS, buildWhatsAppUrl } from '../data/profile';
import WhatsAppReadyPicker from './WhatsAppReadyPicker';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  phoneNumber?: string;
  developerName: string;
}

export default function WhatsAppModal({
  isOpen,
  onClose,
  phoneNumber = '254143791311',
  developerName,
}: WhatsAppModalProps) {
  const [selectedId, setSelectedId] = useState(WHATSAPP_READY_LINKS[0]?.id || 'project-inquiry');
  const [customMessage, setCustomMessage] = useState(
    WHATSAPP_READY_LINKS[0]?.message || 'Hi Ian, I checked out your portfolio and wanted to connect!'
  );
  const [senderName, setSenderName] = useState('');

  if (!isOpen) return null;

  const cleanNumber = (phoneNumber || '254143791311').replace(/[^0-9]/g, '');
  const prefix = senderName.trim() ? `From: ${senderName.trim()}\n` : '';
  const composedUrl = buildWhatsAppUrl(cleanNumber, `${prefix}${customMessage}`);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/60 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 rounded-xl border border-emerald-500/30 shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white font-sans">
                Instant WhatsApp Chat
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                Select a ready topic from the dropdown or customize your message to {developerName}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 rounded-xl transition-colors cursor-pointer shrink-0 border border-slate-200 dark:border-transparent"
            aria-label="Close WhatsApp dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-5 overflow-y-auto bg-white dark:bg-slate-900">
          {/* Dropdown Picker Showing Selected Topic Only */}
          <WhatsAppReadyPicker
            whatsAppNumber={cleanNumber}
            selectedId={selectedId}
            compact
            onSelectChange={(item) => {
              setSelectedId(item.id);
              setCustomMessage(item.message);
            }}
          />

          {/* Optional Custom Message Composer */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase font-bold text-slate-500 dark:text-slate-400">
                Your Name or Company (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Alex (Tech Lead)"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white outline-none focus:border-emerald-500 font-sans"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase font-bold text-slate-500 dark:text-slate-400">
                Customize Message Text
              </label>
              <textarea
                rows={3}
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white outline-none focus:border-emerald-500 font-sans resize-none leading-relaxed"
              />
            </div>

            <a
              href={composedUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center space-x-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Open WhatsApp (+{cleanNumber})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
