import { type MouseEvent, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

interface HeroProps {
  is3DEnabled: boolean;
  onOpenCommand: () => void;
}

export function Hero({ is3DEnabled, onOpenCommand }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [8, -8]);
  const rotateY = useTransform(smoothX, [0, 1], [-8, 8]);
  const sheenX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const sheenBackground = useMotionTemplate`radial-gradient(circle at ${sheenX} ${sheenY}, rgba(0, 240, 255, 0.22), rgba(255, 107, 74, 0.08) 42%, transparent 72%)`;

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!is3DEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, nx)));
    mouseY.set(Math.max(0, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Razor-sharp Copy & CTAs (Zero 3D geometry behind text) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative z-10 lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full glass-pill px-3.5 py-1.5 border border-[#00F0FF]/25">
            <span className="h-2 w-2 rounded-full bg-[#00F0FF] shadow-[0_0_10px_#00F0FF]" />
            <span className="font-mono text-[11px] sm:text-xs tracking-wider text-[#00F0FF] uppercase">
              {PROFILE.eyebrow}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#F4F6FB]">
            {PROFILE.headline}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#94A3B8] max-w-2xl">
            {PROFILE.subheadlinePrefix}
            <span className="text-[#F4F6FB] font-semibold">
              {PROFILE.subheadlineHighlight}
            </span>
            {PROFILE.subheadlineSuffix}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[#00F0FF] px-5 py-3 font-display text-sm font-semibold text-[#090B10] shadow-[0_0_26px_rgba(0,240,255,0.3)] hover:bg-[#3df5ff] hover:shadow-[0_0_36px_rgba(0,240,255,0.5)] transition-all"
            >
              <span>{PROFILE.primaryCta}</span>
              <ArrowDown className="w-4 h-4 sr-only" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl glass-pill px-5 py-3 font-display text-sm font-semibold text-[#F4F6FB] hover:border-[#00F0FF]/45 hover:bg-white/10 transition-all"
            >
              <Mail className="w-4 h-4 text-[#FF6B4A]" />
              <span>{PROFILE.secondaryCta}</span>
            </a>

            <button
              type="button"
              onClick={onOpenCommand}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#090B10]/70 px-3.5 py-3 font-mono text-xs text-[#94A3B8] hover:text-[#00F0FF] hover:border-[#00F0FF]/35 transition-colors cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>⌘K shell</span>
            </button>
          </div>

          {/* Subtle Cyber-Alpine telemetry strip */}
          <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-[#475569]">
            <span>{PROFILE.locationTag}</span>
            <span aria-hidden="true">•</span>
            <span>@micaelmi</span>
            <span aria-hidden="true">•</span>
            <span>REACT • NEXT.JS • NODE.JS • AI</span>
          </div>
        </motion.div>

        {/* Right Column: Clean Mt. Fuji Portrait Card + Framed Ambient Journey Globe */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
          className="relative lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div
            className="relative z-10 w-full max-w-[360px] sm:max-w-[390px]"
            style={{ perspective: 1100 }}
            onMouseMove={handlePointerMove}
            onMouseLeave={handlePointerLeave}
          >
            {/* Ambient backdrop aura behind portrait */}
            <div
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#38BDF8]/18 via-transparent to-[#FB7185]/18 blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <motion.div
              style={
                !is3DEnabled
                  ? undefined
                  : {
                      rotateX,
                      rotateY,
                      transformStyle: 'preserve-3d',
                    }
              }
              className="relative glass-card rounded-3xl p-3 border border-white/12 shadow-[0_30px_70px_rgba(0,0,0,0.75)]"
            >
              {/* Inner portrait viewport */}
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl bg-[#0D121D]">
                {!imgError ? (
                  <img
                    src={PROFILE.imageSrc}
                    alt={PROFILE.imageAlt}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center"
                    loading="eager"
                  />
                ) : (
                  <div className="h-full w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0E1726] via-[#090B10] to-[#1A1216] p-6 text-center">
                    <div className="w-20 h-20 rounded-2xl border border-[#00F0FF]/40 bg-[#00F0FF]/10 flex items-center justify-center font-mono text-2xl font-bold text-[#00F0FF] mb-3">
                      MI
                    </div>
                    <p className="font-display text-lg font-semibold text-[#F4F6FB]">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono text-xs text-[#94A3B8] mt-1">
                      {PROFILE.handle}
                    </p>
                  </div>
                )}

                {/* Subtle bottom gradient for contrast */}
                <div
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#090B10]/85 via-[#090B10]/30 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                {/* Interactive holographic sheen overlay */}
                {is3DEnabled && (
                  <motion.div
                    style={{ background: sheenBackground }}
                    className="absolute inset-0 pointer-events-none mix-blend-screen"
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Card footer metadata inside glass frame */}
              <div className="mt-3 px-2 pb-1 flex items-center justify-between font-mono text-[11px] text-[#94A3B8]">
                <span>MT. FUJI • 2026</span>
                <span className="text-[#00F0FF]">SYS.READY</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
