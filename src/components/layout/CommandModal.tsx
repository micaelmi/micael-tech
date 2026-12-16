import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import { PROFILE, PROJECTS, SKILL_DOMAINS } from '../../data/portfolio';

interface CommandModalProps {
  open: boolean;
  is3DEnabled: boolean;
  onClose: () => void;
  onToggle3D: () => void;
}

interface HistoryEntry {
  id: number;
  command: string;
  lines: string[];
  accent?: 'cyan' | 'coral' | 'neutral';
}

const QUICK_COMMANDS = ['whoami', 'projects', 'stack', 'ping', 'fuji', 'help'] as const;

const FUJI_ASCII = [
  '          /\\          ',
  '         /  \\         Mt. Fuji Telemetry (3,776m)',
  '        / /\\ \\        Elevation: 3,776m • Snapshot from Japan',
  '       / ____ \\       Status: Alpine precision, sunlit horizon (#FF6B4A)',
  '  ____/        \\____  ',
];

export function CommandModal({
  open,
  is3DEnabled,
  onClose,
  onToggle3D,
}: CommandModalProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      id: 1,
      command: 'boot --micael.tech',
      lines: [
        'Connected to micael.tech interactive shell v2026.1',
        'Type a command (whoami, projects, stack, ping, fuji, fx, contact, clear) or click a chip below.',
      ],
      accent: 'cyan',
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idCounter = useRef(2);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, open]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear' || cmd === 'cls') {
      setHistory([]);
      setInput('');
      return;
    }

    let lines: string[] = [];
    let accent: 'cyan' | 'coral' | 'neutral' = 'neutral';

    switch (cmd) {
      case 'help':
        lines = [
          'Available commands:',
          '  whoami    — Engineer bio, location & competitive programming stats',
          '  projects  — List featured builds (Rallies, Ninco, IoT Lab, Fly TM)',
          '  stack     — Inspect core languages, frameworks & VPS tools',
          '  ping      — Check VPS node latency & container status',
          '  fuji      — Render Mt. Fuji elevation telemetry & ASCII art',
          '  contact   — Copy micaelmiranda124@gmail.com to clipboard',
          '  fx        — Toggle 3D Journey Globe & tilt (ON / OFF)',
          '  clear     — Clear terminal buffer',
        ];
        accent = 'cyan';
        break;

      case 'whoami':
        lines = [
          `${PROFILE.name} (${PROFILE.handle})`,
          'Role: Full-Stack Software Engineer • SaaS Founder • IoT Tinkerer',
          'Origin: Piracaia, Brazil ➔ Completed Grad. Cert. in IT @ Kaplan (Melbourne, AU) ➔ Now: São Paulo / Piracaia, BR',
          'Focus: Independent full-stack product engineering & AI workflows',
          'Achievement: Interfatecs National Programming Marathon Top 5 Finalist (250+ teams)',
        ];
        accent = 'cyan';
        break;

      case 'projects':
        lines = PROJECTS.map(
          (p, i) => `  [${i + 1}] ${p.title} — ${p.subtitle} (${p.stack.slice(0, 3).join(', ')})`,
        );
        accent = 'cyan';
        break;

      case 'stack':
        lines = SKILL_DOMAINS.map(
          (d) => `  • ${d.shortLabel}: ${d.skills.join(', ')}`,
        );
        accent = 'neutral';
        break;

      case 'ping':
        lines = [
          'PING micael.tech (vps-mel-edge) 56(84) bytes of data.',
          '64 bytes from nginx-alpine: icmp_seq=1 ttl=64 time=0.42 ms',
          '64 bytes from docker-daemon: icmp_seq=2 ttl=64 time=0.38 ms',
          'Status: 200 OK • Static bundle + Three.js WebGL healthy.',
        ];
        accent = 'cyan';
        break;

      case 'fuji':
        lines = FUJI_ASCII;
        accent = 'coral';
        break;

      case 'contact':
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
          void navigator.clipboard.writeText(PROFILE.email);
        }
        lines = [
          `Copied ${PROFILE.email} to clipboard!`,
          'GitHub: github.com/micaelmi | LinkedIn: linkedin.com/in/micaelmi',
        ];
        accent = 'cyan';
        break;

      case 'fx':
        onToggle3D();
        lines = [
          `Switching 3D engine to ${is3DEnabled ? 'OFF (static fallback)' : 'ON (interactive 3D globe & tilt)'}.`,
        ];
        accent = 'coral';
        break;

      default:
        lines = [
          `Command not found: "${cmd}". Type "help" for available commands.`,
        ];
        accent = 'coral';
        break;
    }

    const nextId = idCounter.current++;
    setHistory((prev) => [...prev, { id: nextId, command: raw.trim(), lines, accent }]);
    setInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive developer terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07090E]/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl glass-card rounded-2xl overflow-hidden border border-[#00F0FF]/25 shadow-[0_24px_70px_rgba(0,0,0,0.85)]"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#0A0E17]/85">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B4A]/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <Terminal className="w-4 h-4 text-[#00F0FF] ml-1" />
                <span className="font-mono text-xs text-[#F4F6FB]">
                  micael@vps:~
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F4F6FB] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Command Chips */}
            <div className="px-4 py-2.5 border-b border-white/5 bg-[#0A0E17]/60 flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[11px] text-[#475569] mr-1">
                quick:
              </span>
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="font-mono text-[11px] px-2 py-0.5 rounded-md border border-white/10 bg-white/[0.04] text-[#94A3B8] hover:text-[#00F0FF] hover:border-[#00F0FF]/40 transition-colors cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Terminal Output Log */}
            <div
              ref={scrollRef}
              className="h-72 overflow-y-auto px-4 py-4 font-mono text-xs space-y-3 bg-[#07090E]/75"
            >
              {history.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  <div className="flex items-center gap-2 text-[#F4F6FB]">
                    <span className="text-[#00F0FF]">$</span>
                    <span>{entry.command}</span>
                  </div>
                  <div
                    className={`pl-4 space-y-0.5 whitespace-pre-wrap leading-relaxed ${
                      entry.accent === 'coral'
                        ? 'text-[#FF6B4A]'
                        : entry.accent === 'cyan'
                          ? 'text-[#94A3B8]'
                          : 'text-[#94A3B8]'
                    }`}
                  >
                    {entry.lines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2 px-4 py-3 border-t border-white/10 bg-[#0A0E17]/90"
            >
              <span className="font-mono text-xs text-[#00F0FF]">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (e.g. whoami, fuji, ping, projects)..."
                aria-label="Terminal command input"
                className="flex-1 bg-transparent font-mono text-xs text-[#F4F6FB] placeholder:text-[#475569] focus:outline-none"
              />
              <span className="font-mono text-[10px] text-[#475569] hidden sm:inline">
                ESC to close
              </span>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
