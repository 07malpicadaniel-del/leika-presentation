import { useEffect, useRef } from 'react';
import type { SectionId } from '../data/content';

interface EcosystemCanvasProps {
  activeSection: SectionId;
  pulseCount: number;
}

interface NodeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number;
  radius: number;
}

interface PulseRing {
  radius: number;
  alpha: number;
}

const SECTION_CAMERA: Record<
  SectionId,
  { panX: number; panY: number; zoom: number; rgb: [number, number, number]; secondary: [number, number, number] }
> = {
  hero: { panX: 0, panY: 0, zoom: 1.0, rgb: [56, 189, 248], secondary: [99, 102, 241] },
  axis: { panX: 120, panY: -20, zoom: 1.08, rgb: [56, 189, 248], secondary: [14, 165, 233] },
  bob: { panX: 240, panY: 28, zoom: 1.15, rgb: [167, 139, 250], secondary: [52, 211, 153] },
  aurora: { panX: 360, panY: -24, zoom: 1.1, rgb: [52, 211, 153], secondary: [251, 191, 36] },
  molex: { panX: 480, panY: 16, zoom: 1.16, rgb: [34, 211, 238], secondary: [56, 189, 248] },
};

function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

export function EcosystemCanvas({ activeSection, pulseCount }: EcosystemCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetSectionRef = useRef<SectionId>(activeSection);
  const ringsRef = useRef<PulseRing[]>([]);

  useEffect(() => {
    targetSectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    if (pulseCount > 0) {
      ringsRef.current.push({ radius: 28, alpha: 0.34 });
      if (ringsRef.current.length > 4) {
        ringsRef.current.shift();
      }
    }
  }, [pulseCount]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Deterministic lightweight spatial mesh nodes (~44 particles for silky 60 FPS)
    const particleCount = 44;
    const particles: NodeParticle[] = Array.from({ length: particleCount }, (_, i) => {
      const seed = (i + 1) * 1.6180339;
      return {
        x: ((Math.sin(seed * 12.9898) * 43758.5453) % 1 + 1) % 1 * (width + 640) - 100,
        y: ((Math.cos(seed * 78.233) * 19341.231) % 1 + 1) % 1 * (height + 240) - 120,
        vx: (Math.sin(seed * 4.3) * 0.14),
        vy: (Math.cos(seed * 3.1) * 0.12),
        depth: 0.35 + ((i % 5) * 0.16),
        radius: 1.15 + (i % 3) * 0.55,
      };
    });

    const initial = SECTION_CAMERA[targetSectionRef.current];
    const cam = {
      panX: initial.panX,
      panY: initial.panY,
      zoom: initial.zoom,
      r: initial.rgb[0],
      g: initial.rgb[1],
      b: initial.rgb[2],
      sr: initial.secondary[0],
      sg: initial.secondary[1],
      sb: initial.secondary[2],
      mouseX: 0,
      mouseY: 0,
      targetMouseX: 0,
      targetMouseY: 0,
    };

    const onMouseMove = (e: MouseEvent) => {
      cam.targetMouseX = (e.clientX / Math.max(width, 1) - 0.5) * 24;
      cam.targetMouseY = (e.clientY / Math.max(height, 1) - 0.5) * 18;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let rafId = 0;

    const renderFrame = (animate: boolean) => {
      const target = SECTION_CAMERA[targetSectionRef.current];

      // Smooth virtual camera & chromatic atmosphere interpolation
      cam.panX = lerp(cam.panX, target.panX, 0.045);
      cam.panY = lerp(cam.panY, target.panY, 0.045);
      cam.zoom = lerp(cam.zoom, target.zoom, 0.045);
      cam.r = lerp(cam.r, target.rgb[0], 0.05);
      cam.g = lerp(cam.g, target.rgb[1], 0.05);
      cam.b = lerp(cam.b, target.rgb[2], 0.05);
      cam.sr = lerp(cam.sr, target.secondary[0], 0.05);
      cam.sg = lerp(cam.sg, target.secondary[1], 0.05);
      cam.sb = lerp(cam.sb, target.secondary[2], 0.05);
      cam.mouseX = lerp(cam.mouseX, cam.targetMouseX, 0.06);
      cam.mouseY = lerp(cam.mouseY, cam.targetMouseY, 0.06);

      ctx.clearRect(0, 0, width, height);

      const primaryRgb = `${Math.round(cam.r)}, ${Math.round(cam.g)}, ${Math.round(cam.b)}`;
      const secondaryRgb = `${Math.round(cam.sr)}, ${Math.round(cam.sg)}, ${Math.round(cam.sb)}`;

      // Subtle atmospheric orbital glow tied to active module
      const bloomX = width * 0.52 - cam.mouseX * 1.4;
      const bloomY = height * 0.22 - cam.mouseY * 1.2;
      const grad = ctx.createRadialGradient(
        bloomX,
        bloomY,
        10,
        bloomX,
        bloomY,
        Math.max(width, height) * 0.58
      );
      grad.addColorStop(0, `rgba(${primaryRgb}, 0.11)`);
      grad.addColorStop(0.45, `rgba(${secondaryRgb}, 0.045)`);
      grad.addColorStop(1, 'rgba(7, 8, 13, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Reactive concentric telemetry pulse rings on ecosystem actions
      for (let i = ringsRef.current.length - 1; i >= 0; i -= 1) {
        const ring = ringsRef.current[i];
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.48, ring.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${primaryRgb}, ${ring.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ring.radius += 5.5;
        ring.alpha *= 0.945;
        if (ring.alpha < 0.01) {
          ringsRef.current.splice(i, 1);
        }
      }

      // Compute projected 2.5D coordinates for each spatial node
      const projected: { sx: number; sy: number; depth: number; r: number }[] = [];

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -140) p.x = width + 540;
          if (p.x > width + 560) p.x = -120;
          if (p.y < -140) p.y = height + 120;
          if (p.y > height + 140) p.y = -120;
        }

        const relX =
          (p.x - cam.panX * p.depth - width * 0.5) * (0.88 + (cam.zoom - 1) * p.depth) +
          width * 0.5 -
          cam.mouseX * p.depth;
        const relY =
          (p.y - cam.panY * p.depth - height * 0.5) * (0.88 + (cam.zoom - 1) * p.depth) +
          height * 0.5 -
          cam.mouseY * p.depth;

        projected.push({ sx: relX, sy: relY, depth: p.depth, r: p.radius });
      }

      // Draw crisp proximity synaptic / network edges
      const maxDist = 155;
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        if (a.sx < -40 || a.sx > width + 40 || a.sy < -40 || a.sy > height + 40) continue;

        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14 * ((a.depth + b.depth) * 0.5);
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = `rgba(${primaryRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < projected.length; i += 1) {
        const pt = projected[i];
        if (pt.sx < -20 || pt.sx > width + 20 || pt.sy < -20 || pt.sy > height + 20) continue;

        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.r, 0, Math.PI * 2);
        const alpha = 0.16 + pt.depth * 0.28;
        ctx.fillStyle =
          i % 4 === 0
            ? `rgba(${secondaryRgb}, ${alpha.toFixed(3)})`
            : `rgba(${primaryRgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (animate) {
        rafId = window.requestAnimationFrame(() => renderFrame(true));
      }
    };

    if (prefersReducedMotion) {
      renderFrame(false);
    } else {
      rafId = window.requestAnimationFrame(() => renderFrame(true));
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
