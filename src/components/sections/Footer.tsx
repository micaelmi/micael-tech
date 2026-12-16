import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Server, Terminal } from 'lucide-react';
import { FOOTER_COPY, PROFILE, SOCIAL_LINKS } from '../../data/portfolio';
import { DevToIcon, GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';

interface FooterProps {
  onOpenCommand: () => void;
}

const SOCIAL_ICON_MAP = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  devto: DevToIcon,
};

export function Footer({ onOpenCommand }: FooterProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="relative pt-16 pb-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
        >
          <p className="font-mono text-xs tracking-widest uppercase text-[#00F0FF] mb-3">
            // initialize_connection
          </p>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4F6FB] max-w-2xl mx-auto leading-tight">
            {FOOTER_COPY.headline}
          </h2>

          <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl mx-auto mt-4">
            {FOOTER_COPY.subcopy}
          </p>

          {/* Copy-to-clipboard Email CTA + Toast */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group inline-flex items-center gap-3 rounded-2xl bg-[#00F0FF]/12 border border-[#00F0FF]/40 px-5 py-3.5 font-mono text-sm sm:text-base text-[#F4F6FB] hover:bg-[#00F0FF]/20 hover:border-[#00F0FF] transition-all cursor-pointer shadow-[0_0_25px_rgba(0,240,255,0.16)]"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-[#00F0FF] group-hover:scale-110 transition-transform" />
              )}
              <span>{PROFILE.email}</span>
            </button>

            <div className="h-6 flex items-center justify-center">
              <AnimatePresence>
                {copied && (
                  <motion.span
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    role="status"
                    aria-live="polite"
                    className="font-mono text-xs text-emerald-400"
                  >
                    {FOOTER_COPY.toastText}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Social Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {SOCIAL_LINKS.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.id];
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-2 font-mono text-xs text-[#94A3B8] hover:text-[#00F0FF] hover:border-[#00F0FF]/40 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>

          {/* Bottom Metadata Bar */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#475569]">
            <div className="inline-flex items-center gap-2 text-[#94A3B8]">
              <Server className="w-3.5 h-3.5 text-emerald-400" />
              <span>{FOOTER_COPY.vpsBadge}</span>
            </div>

            <div className="flex items-center gap-4">
              <span>© {new Date().getFullYear()} {PROFILE.name}</span>
              <button
                type="button"
                onClick={onOpenCommand}
                title="Open Command Terminal (Cmd+K / Ctrl+K)"
                aria-label="Open Command Terminal"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[#94A3B8] hover:text-[#00F0FF] hover:border-[#00F0FF]/40 transition-colors cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 text-[#00F0FF]" />
                <span>Cmd+K</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
