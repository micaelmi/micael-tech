import { useEffect, useState } from 'react';
import { Menu, Terminal, X } from 'lucide-react';
import { NAV_LINKS, PROFILE, SOCIAL_LINKS } from '../../data/portfolio';
import { DevToIcon, GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';

interface NavbarProps {
  is3DEnabled: boolean;
  onToggle3D: () => void;
  onOpenCommand: () => void;
}

const SOCIAL_ICON_MAP = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  devto: DevToIcon,
};

export function Navbar({ is3DEnabled, onToggle3D, onOpenCommand }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>('projects');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.sectionId)).filter(
      Boolean,
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 pt-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto glass-card rounded-2xl px-4 sm:px-5 py-2.5 flex items-center justify-between gap-4 pointer-events-auto"
      >
        {/* Left: Brand + Blinking Cursor + Live VPS Status Pill */}
        <div className="flex items-center gap-3 min-w-0">
          <a
            href="#top"
            className="font-mono text-sm sm:text-base font-semibold tracking-tight text-[#F4F6FB] hover:text-[#00F0FF] transition-colors flex items-center whitespace-nowrap"
          >
            <span>{PROFILE.brand}</span>
            <span
              className="text-[#00F0FF] animate-cursor-blink ml-0.5"
              aria-hidden="true"
            >
              _
            </span>
          </a>

          <span className="hidden lg:inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300 whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            {PROFILE.statusText}
          </span>
        </div>

        {/* Center: Smooth-scroll anchor links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.sectionId;
            return (
              <li key={link.sectionId}>
                <a
                  href={link.href}
                  className={`font-mono text-xs px-3 py-1.5 rounded-lg transition-colors ${
                    isActive
                      ? 'text-[#00F0FF] bg-[#00F0FF]/10 border border-[#00F0FF]/25'
                      : 'text-[#94A3B8] hover:text-[#F4F6FB] hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Socials + Terminal + 3D FX Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden sm:flex items-center gap-1">
            {SOCIAL_LINKS.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.id];
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="p-2 rounded-lg text-[#94A3B8] hover:text-[#00F0FF] hover:bg-white/5 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCommand}
            title="Open Command Terminal (Ctrl+K / Cmd+K)"
            aria-label="Open interactive command terminal"
            className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] text-[#94A3B8] hover:text-[#F4F6FB] hover:border-[#00F0FF]/40 transition-colors cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span>⌘K</span>
          </button>

          <button
            type="button"
            onClick={onToggle3D}
            aria-pressed={is3DEnabled}
            title={
              is3DEnabled
                ? '3D Journey Globe & tilt active. Click to switch 3D OFF.'
                : '3D effects disabled. Click to enable 3D.'
            }
            className={`font-mono text-[11px] px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
              is3DEnabled
                ? 'border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF] hover:bg-[#00F0FF]/20'
                : 'border-[#FF6B4A]/40 bg-[#FF6B4A]/10 text-[#FF6B4A] hover:bg-[#FF6B4A]/20'
            }`}
          >
            {is3DEnabled ? '[ 3D: ON ]' : '[ 3D: OFF ]'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden p-2 rounded-lg text-[#94A3B8] hover:text-[#F4F6FB] hover:bg-white/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 glass-card rounded-2xl p-4 pointer-events-auto">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.sectionId}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono text-sm px-3 py-2 rounded-lg text-[#94A3B8] hover:text-[#00F0FF] hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-2 rounded-lg text-[#94A3B8] hover:text-[#00F0FF] hover:bg-white/5 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommand();
              }}
              className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-[#F4F6FB] cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>Terminal</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
