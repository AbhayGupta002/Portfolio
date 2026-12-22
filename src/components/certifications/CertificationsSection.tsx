import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Calendar,
  Download,
  ExternalLink,
  Maximize2,
  X,
  Building2,
  Users,
  Sparkles,
  FileBadge2,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { ScrollReveal, ScrollTextReveal } from '../common/ScrollReveal';

interface OfficialCertificate {
  id: string;
  title: string;
  subtitle: string;
  issuer: string;
  department: string;
  date: string;
  role: string;
  projectTitle: string;
  partners: string;
  imageUrl: string;
  pdfUrl: string;
  downloadName: string;
}

const OFFICIAL_CERTIFICATES: OfficialCertificate[] = [
  {
    id: 'ai-manthan-2026',
    title: 'AI मंथन 2026',
    subtitle: 'From Circuit to Intelligence',
    issuer: 'IPS Academy, Institute of Engineering & Science (RGPV)',
    department: 'Department of Electronics & Communication Engineering',
    date: 'May 12, 2026',
    role: 'Team Member',
    projectTitle: 'Nutri Wise',
    partners: 'IEEE · IETE · Skill India · AICTE IDEA Lab · IIC',
    imageUrl: './certificates/AI_Manthan_2026_Certificate.jpg',
    pdfUrl: './certificates/AI_Manthan_2026_Certificate.pdf',
    downloadName: 'Abhay_Gupta_AI_Manthan_2026_Certificate.pdf',
  },
];

export const CertificationsSection: React.FC = () => {
  const { isDark } = useTheme();
  const [selectedCert, setSelectedCert] = useState<OfficialCertificate | null>(null);

  useBodyScrollLock(Boolean(selectedCert));

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="scroll-mt-20 px-3.5 py-10 sm:px-6 sm:py-18 transition-colors"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <ScrollReveal className="mb-6 sm:mb-10 flex flex-col justify-between gap-3.5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="section-kicker font-mono">
              <FileBadge2 className="h-4 w-4" /> Official Certificates
            </span>
            <h2 className="section-title">
              <ScrollTextReveal text="Certifications & achievements." />
            </h2>
            <p className="section-copy">
              Verified event and competition certificates displayed in their original format. Tap any certificate to inspect full size or download the original PDF.
            </p>
          </div>
        </ScrollReveal>

        {/* Certificate Cards */}
        <div className="space-y-5 sm:space-y-7">
          {OFFICIAL_CERTIFICATES.map((cert, idx) => (
            <ScrollReveal
              key={cert.id}
              delay={idx * 0.12}
              className={`rounded-2xl sm:rounded-3xl border overflow-hidden transition-all duration-300 ${
                isDark
                  ? 'border-blue-900/50 bg-[#0B1528]/90 shadow-[0_20px_50px_rgba(0,0,0,0.45)] hover:border-cyan-500/40'
                  : 'border-slate-200/90 bg-white/90 shadow-sm hover:border-blue-400/60'
              } backdrop-blur-xl`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Original Format Certificate Frame (7 cols on desktop, full width on mobile) */}
                <div
                  className={`lg:col-span-7 p-3.5 sm:p-5 lg:p-6 flex items-center justify-center ${
                    isDark ? 'bg-[#070F1E]/80' : 'bg-slate-100/80'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="group relative w-full block rounded-xl sm:rounded-2xl overflow-hidden bg-white shadow-lg ring-1 ring-slate-200/90 dark:ring-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-zoom-in transition-transform duration-300 hover:scale-[1.01]"
                    aria-label={`View ${cert.title} certificate in full size`}
                  >
                    {/* Exact original A4 landscape aspect ratio (1800 x 1274) */}
                    <div className="relative w-full aspect-[1800/1274] bg-white">
                      <img
                        src={cert.imageUrl}
                        alt={`${cert.title} Certificate — ${cert.issuer}`}
                        className="w-full h-full object-contain block"
                        loading="lazy"
                      />
                    </div>

                    {/* Subtle hover overlay (desktop) & tap cue */}
                    <div className="pointer-events-none absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900/85 text-white px-3 py-1.5 text-xs font-mono font-semibold opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                        <Maximize2 className="h-3.5 w-3.5" /> View Full Size
                      </span>
                    </div>
                  </button>
                </div>

                {/* Certificate Metadata & Actions (5 cols on desktop) */}
                <div className="lg:col-span-5 p-4 sm:p-6 lg:p-8 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 text-[11px] font-mono font-semibold text-blue-700 dark:text-cyan-300">
                        <Award className="h-3.5 w-3.5" /> Certificate
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-[#101D33] border border-slate-200/80 dark:border-blue-900/40 px-2.5 py-1 text-[11px] font-mono font-medium text-slate-700 dark:text-slate-300">
                        <Calendar className="h-3 w-3 text-blue-600 dark:text-cyan-400" />
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm font-mono font-medium text-blue-600 dark:text-cyan-400">
                      {cert.subtitle}
                    </p>

                    <div className="mt-4 space-y-2.5 text-xs sm:text-sm">
                      <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-200">
                        <Building2 className="h-4 w-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="block font-semibold">{cert.issuer}</span>
                          <span className="block text-xs text-slate-500 dark:text-slate-400">
                            {cert.department}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-200">
                        <Users className="h-4 w-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                        <span>
                          Role: <strong className="font-semibold">{cert.role}</strong> · Project:{' '}
                          <strong className="font-semibold">"{cert.projectTitle}"</strong>
                        </span>
                      </div>

                      <div className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300">
                        <Sparkles className="h-4 w-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                        <span className="text-xs font-mono leading-relaxed">
                          {cert.partners}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mobile-Friendly Action Buttons */}
                  <div className="pt-4 border-t border-slate-200/80 dark:border-blue-900/40 flex flex-wrap items-center gap-2 sm:gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm transition active:scale-95 cursor-pointer"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>View Full</span>
                    </button>

                    <a
                      href={cert.pdfUrl}
                      download={cert.downloadName}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-blue-800/70 bg-white dark:bg-[#0E1A30] px-3.5 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-blue-500 dark:hover:border-cyan-400 transition active:scale-95"
                    >
                      <Download className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                      <span>PDF</span>
                    </a>

                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center p-2.5 rounded-xl border border-slate-300 dark:border-blue-800/70 bg-white dark:bg-[#0E1A30] text-slate-700 dark:text-slate-300 hover:border-blue-500 dark:hover:border-cyan-400 transition active:scale-95"
                      title="Open original PDF in new tab"
                      aria-label="Open original PDF in new tab"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Fullscreen Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2.5 sm:p-5 overflow-y-auto overscroll-contain"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-2xl sm:rounded-3xl border border-slate-700/70 bg-[#0B1528] text-white shadow-2xl overflow-hidden"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between gap-2 px-3.5 py-3 sm:px-5 sm:py-3.5 border-b border-blue-900/50">
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold truncate">
                    {selectedCert.title} — {selectedCert.subtitle}
                  </h3>
                  <p className="text-[11px] font-mono text-slate-400 truncate">
                    {selectedCert.issuer} · {selectedCert.date}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <a
                    href={selectedCert.pdfUrl}
                    download={selectedCert.downloadName}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-white transition"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Download PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    className="rounded-xl p-1.5 sm:p-2 text-slate-300 hover:bg-white/10 hover:text-white transition cursor-pointer"
                    aria-label="Close certificate preview"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Original Full-Resolution Certificate Display */}
              <div className="p-2.5 sm:p-5 bg-[#050A14] flex items-center justify-center">
                <div className="w-full aspect-[1800/1274] rounded-lg sm:rounded-xl overflow-hidden bg-white shadow-2xl">
                  <img
                    src={selectedCert.imageUrl}
                    alt={`${selectedCert.title} Official Certificate`}
                    className="w-full h-full object-contain block"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
