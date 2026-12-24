import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import { type BurstType } from '../data/birthdayData';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  rotation: number;
  vr: number;
  gravity: number;
  shape: 'circle' | 'heart' | 'star' | 'confetti' | 'ring';
}

interface AmbientMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  color: string;
}

export interface ParticleCanvasHandle {
  burst: (x: number, y: number, type?: BurstType, count?: number) => void;
  fireworkShow: (count?: number) => void;
  ambientClickBurst: (x: number, y: number) => void;
}

const COLORS = [
  '#f5d393',
  '#f4a7b9',
  '#ffd6e0',
  '#c8a6f7',
  '#89d6d0',
  '#fff1d6',
  '#ee9ccf',
];

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  const s = size * 0.55;
  ctx.moveTo(0, s * 0.6);
  ctx.bezierCurveTo(s * 1.4, -s * 0.4, s * 0.9, -s * 1.5, 0, -s * 0.5);
  ctx.bezierCurveTo(-s * 0.9, -s * 1.5, -s * 1.4, -s * 0.4, 0, s * 0.6);
  ctx.fill();
}

function drawStar(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  const spikes = 5;
  const outer = size;
  const inner = size * 0.45;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (i * Math.PI) / spikes - Math.PI / 2;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export const ParticleCanvas = forwardRef<ParticleCanvasHandle>(
  function ParticleCanvas(_, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const motesRef = useRef<AmbientMote[]>([]);

    const spawnBurst = (
      x: number,
      y: number,
      type: BurstType = 'sparkles',
      count = 28
    ) => {
      const particles = particlesRef.current;
      // Cap total particles to guarantee smooth 60fps
      if (particles.length > 360) {
        particles.splice(0, particles.length - 300);
      }

      if (type === 'goldRing' || type === 'glow') {
        particles.push({
          x,
          y,
          vx: 0,
          vy: 0,
          size: 16,
          alpha: 0.9,
          decay: 0.024,
          color: '#f5d393',
          rotation: 0,
          vr: 0,
          gravity: 0,
          shape: 'ring',
        });
      }

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
        const speed =
          type === 'firework'
            ? 2.2 + Math.random() * 5.2
            : type === 'confetti'
            ? 2 + Math.random() * 4.5
            : 1.4 + Math.random() * 3.8;

        let shape: Particle['shape'] = 'circle';
        if (type === 'hearts') shape = 'heart';
        else if (type === 'stars' || type === 'sparkles' || type === 'butterflies')
          shape = Math.random() > 0.35 ? 'star' : 'circle';
        else if (type === 'confetti' || type === 'petals') shape = 'confetti';
        else if (type === 'firework')
          shape = Math.random() > 0.65 ? 'star' : 'circle';

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy:
            Math.sin(angle) * speed -
            (type === 'confetti' || type === 'hearts' ? 2.4 : 0.6),
          size:
            type === 'hearts'
              ? 6 + Math.random() * 6
              : type === 'confetti'
              ? 6 + Math.random() * 6
              : 3 + Math.random() * 4.5,
          alpha: 1,
          decay:
            type === 'firework'
              ? 0.014 + Math.random() * 0.01
              : 0.017 + Math.random() * 0.012,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.16,
          gravity:
            type === 'bubbles'
              ? -0.05
              : type === 'hearts'
              ? -0.03
              : type === 'confetti'
              ? 0.11
              : 0.06,
          shape,
        });
      }
    };

    useImperativeHandle(ref, () => ({
      burst: (x, y, type = 'sparkles', count = 28) => {
        spawnBurst(x, y, type, count);
      },
      ambientClickBurst: (x, y) => {
        spawnBurst(x, y, 'sparkles', 10);
      },
      fireworkShow: (count = 5) => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        for (let i = 0; i < count; i++) {
          window.setTimeout(() => {
            const fx = w * (0.16 + Math.random() * 0.68);
            const fy = h * (0.14 + Math.random() * 0.36);
            spawnBurst(fx, fy, 'firework', 40);
          }, i * 290);
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      window.addEventListener('resize', resize);

      // Seed ambient firefly motes
      const moteCount = prefersReduced ? 12 : 34;
      motesRef.current = Array.from({ length: moteCount }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.1 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.1 - Math.random() * 0.28,
        alpha: 0.25 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.45 ? '#f5d393' : '#f4a7b9',
      }));

      let rafId = 0;
      const tick = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        ctx.clearRect(0, 0, w, h);

        // Ambient twinkling motes
        for (const m of motesRef.current) {
          m.phase += 0.018;
          m.x += m.vx + Math.sin(m.phase) * 0.14;
          m.y += m.vy;
          if (m.y < -12) {
            m.y = h + 12;
            m.x = Math.random() * w;
          }
          if (m.x < -12) m.x = w + 12;
          if (m.x > w + 12) m.x = -12;
          const a = m.alpha * (0.65 + 0.35 * Math.sin(m.phase * 1.4));
          ctx.save();
          ctx.globalAlpha = a;
          ctx.fillStyle = m.color;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Active particles
        const next: Particle[] = [];
        for (const p of particlesRef.current) {
          if (p.shape === 'ring') {
            p.size += 5.6;
            p.alpha -= p.decay;
          } else {
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.985;
            p.vy = p.vy * 0.985 + p.gravity;
            p.rotation += p.vr;
            p.alpha -= p.decay;
          }

          if (p.alpha <= 0.02) continue;
          next.push(p);

          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.strokeStyle = p.color;

          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.shape === 'heart') {
            drawHeart(ctx, p.size);
          } else if (p.shape === 'star') {
            drawStar(ctx, p.size * 0.72);
          } else if (p.shape === 'confetti') {
            ctx.fillRect(-p.size * 0.55, -p.size * 0.28, p.size * 1.1, p.size * 0.56);
          } else if (p.shape === 'ring') {
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        }
        particlesRef.current = next;

        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40"
      />
    );
  }
);
