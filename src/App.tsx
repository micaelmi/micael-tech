import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { StarfieldBackground } from './components/canvas/StarfieldBackground';
import { JourneyGlobe } from './components/canvas/JourneyGlobe';
import { Navbar } from './components/layout/Navbar';
import { BackToTopButton } from './components/layout/BackToTopButton';
import { CommandModal } from './components/layout/CommandModal';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { Journey } from './components/sections/Journey';
import { BeyondCode } from './components/sections/BeyondCode';
import { Footer } from './components/sections/Footer';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function App() {
  const [is3DEnabled, setIs3DEnabled] = useState<boolean>(
    () => !prefersReducedMotion(),
  );
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Global Cmd+K / Ctrl+K shortcut for interactive terminal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Initialize Lenis smooth scroll unless 3D / reduced-motion is turned off
  useEffect(() => {
    if (!is3DEnabled) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
    };
  }, [is3DEnabled]);

  const handleScrollTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({
        top: 0,
        behavior: is3DEnabled ? 'smooth' : 'auto',
      });
    }
  };

  return (
    <MotionConfig reducedMotion={is3DEnabled ? 'user' : 'always'}>
      <div className="relative min-h-screen bg-[#090B10] text-[#F4F6FB] overflow-x-clip">
        {/* Deepest Layer: Subtle Stars + Centered Fixed Low-Opacity Planet */}
        <StarfieldBackground is3DEnabled={is3DEnabled} />

        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center"
        >
          <div className="w-[min(86vw,640px)] h-[min(86vw,640px)] p-4 globe-vignette-mask opacity-[0.26]">
            <JourneyGlobe
              activeLocation="br"
              is3DEnabled={is3DEnabled}
              mode="hero"
            />
          </div>
        </div>

        <div className="relative z-10">
          <Navbar
            is3DEnabled={is3DEnabled}
            onToggle3D={() => setIs3DEnabled((prev) => !prev)}
            onOpenCommand={() => setCommandOpen(true)}
          />

          <main>
            <Hero
              is3DEnabled={is3DEnabled}
              onOpenCommand={() => setCommandOpen(true)}
            />
            <Projects is3DEnabled={is3DEnabled} />
            <Skills />
            <Journey is3DEnabled={is3DEnabled} />
            <BeyondCode />
          </main>

          <Footer onOpenCommand={() => setCommandOpen(true)} />
        </div>

        <BackToTopButton onScrollTop={handleScrollTop} />

        {/* Cmd+K / Ctrl+K Mini-Terminal Easter Egg */}
        <CommandModal
          open={commandOpen}
          is3DEnabled={is3DEnabled}
          onClose={() => setCommandOpen(false)}
          onToggle3D={() => setIs3DEnabled((prev) => !prev)}
        />
      </div>
    </MotionConfig>
  );
}
