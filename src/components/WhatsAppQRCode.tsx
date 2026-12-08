import React, { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  MessageSquare,
  Smartphone,
  Copy,
  Check,
  ExternalLink,
  Download,
  RotateCcw,
} from 'lucide-react';
import { WHATSAPP_READY_LINKS, buildWhatsAppUrl } from '../data/profile';

interface WhatsAppQRCodeProps {
  phoneNumber?: string;
  developerName?: string;
  className?: string;
}

export default function WhatsAppQRCode({
  phoneNumber = '254143791311',
  developerName = 'Ian Kipkoech',
  className = '',
}: WhatsAppQRCodeProps) {
  const [selectedPreset, setSelectedPreset] = useState<number>(0);
  const [customMessage, setCustomMessage] = useState<string>(
    WHATSAPP_READY_LINKS[0]?.message || "Hi Ian, I visited your portfolio and I'd like to connect."
  );
  const [copied, setCopied] = useState<boolean>(false);
  const qrWrapperRef = useRef<HTMLDivElement>(null);

  const cleanPhone = (phoneNumber || '254143791311').replace(/[^0-9]/g, '');
  const whatsAppUrl = buildWhatsAppUrl(cleanPhone, customMessage);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(whatsAppUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handlePresetSelect = (index: number) => {
    setSelectedPreset(index);
    setCustomMessage(WHATSAPP_READY_LINKS[index]?.message || '');
  };

  const handleDownloadQR = () => {
    if (!qrWrapperRef.current) return;
    const svg = qrWrapperRef.current.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width + 40;
      canvas.height = img.height + 40;
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 20, 20);
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = 'ian-kipkoech-whatsapp-qr.png';
        downloadLink.href = pngFile;
        downloadLink.click();
      }
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <div
      className={`p-5 sm:p-6 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm dark:shadow-none backdrop-blur-xl space-y-6 ${className}`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-sans">
              WhatsApp QR &amp; Custom Message Link
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Scan with your phone camera or edit the text and launch WhatsApp to {developerName}
            </p>
          </div>
        </div>

        <div className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-500/30 self-start sm:self-auto">
          +{cleanPhone}
        </div>
      </div>

      {/* Main Grid: QR Code Left + Interactive Generator Right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left Column: QR Code */}
        <div className="md:col-span-5 flex flex-col items-center justify-center space-y-3">
          <div
            ref={qrWrapperRef}
            className="p-4 bg-white rounded-2xl border-2 border-emerald-500/30 shadow-lg shadow-emerald-500/10 relative"
          >
            <QRCodeSVG
              value={whatsAppUrl}
              size={180}
              level="H"
              marginSize={2}
              fgColor="#090d16"
              bgColor="#ffffff"
            />
          </div>

          <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400 text-center">
            Works with iOS Camera, Android &amp; WhatsApp
          </span>

          <button
            type="button"
            onClick={handleDownloadQR}
            className="text-[11px] font-mono font-medium text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PNG</span>
          </button>
        </div>

        {/* Right Column: Interactive Generator Customizer */}
        <div className="md:col-span-7 space-y-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono uppercase font-bold text-slate-600 dark:text-slate-400 block">
              1. Pick a Pre-Filled Template
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {WHATSAPP_READY_LINKS.map((preset, idx) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePresetSelect(idx)}
                  className={`px-3 py-2 text-xs font-semibold rounded-xl border text-left transition-all cursor-pointer truncate ${
                    selectedPreset === idx
                      ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-300 font-bold'
                      : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  {preset.title}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-mono uppercase font-bold text-slate-600 dark:text-slate-400 block">
                2. Customize Message Text
              </label>
              <button
                type="button"
                onClick={() => setCustomMessage(WHATSAPP_READY_LINKS[selectedPreset]?.message || '')}
                className="text-[10px] font-mono text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>
            <textarea
              rows={3}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Type custom text to include in your WhatsApp link..."
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-none focus:border-emerald-500 resize-none font-sans leading-relaxed"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-1.5 min-w-[150px]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Open in WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5 ml-0.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              className={`py-2.5 px-4 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                copied
                  ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border-emerald-500'
                  : 'bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
