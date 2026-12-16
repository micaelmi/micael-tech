import { useEffect, useRef } from 'react';

interface StarfieldBackgroundProps {
  is3DEnabled: boolean;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  driftY: number;
  color: string;
}

const STAR_COLORS = ['#E2E8F0', '#F8FAFC', '#38BDF8', '#FDBA74'];

export function StarfieldBackground({ is3DEnabled }: StarfieldBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const starCount = width < 768 ? 75 : 135;
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => {
      // Deterministic pseudo-random scatter so stars never flicker on re-render
      const s1 = Math.sin(i * 12.9898 + 1.23) * 43758.5453;
      const s2 = Math.sin(i * 78.233 + 4.56) * 43758.5453;
      const s3 = Math.sin(i * 39.425 + 7.89) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      return {
        x: r1 * width,
        y: r2 * height,
        radius: 0.55 + r3 * 1.15,
        baseAlpha: 0.14 + r3 * 0.34,
        phase: r1 * Math.PI * 2,
        speed: 0.4 + r2 * 0.9,
        driftY: 4 + r3 * 8,
        color: STAR_COLORS[i % STAR_COLORS.length],
      };
    });

    const resize = () => {
      const prevW = Math.max(1, width);
      const prevH = Math.max(1, height);
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (const star of stars) {
        star.x = (star.x / prevW) * width;
        star.y = (star.y / prevH) * height;
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const draw = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (is3DEnabled) {
          star.y -= star.driftY * dt;
          if (star.y < -4) {
            star.y = height + 4;
          }
        }
        const twinkle = is3DEnabled
          ? 0.65 + 0.35 * Math.sin(t * star.speed + star.phase)
          : 1;

        ctx.globalAlpha = star.baseAlpha * twinkle;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (is3DEnabled) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    if (is3DEnabled) {
      rafId = window.requestAnimationFrame(draw);
    } else {
      draw(performance.now());
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [is3DEnabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
