import { useEffect, useRef } from 'react';
import type { SectionId } from '../data/content';

interface EcosystemCanvasProps {
  activeSection: SectionId;
  pulseCount: number;
}

interface PulseRing {
  radius: number;
  alpha: number;
}

const SECTION_CAMERA: Record<SectionId, { panX: number; panY: number }> = {
  hero: { panX: 0, panY: 0 },
  axis: { panX: 160, panY: 0 },
  bob: { panX: 320, panY: 20 },
  aurora: { panX: 480, panY: -16 },
  molex: { panX: 640, panY: 12 },
};

function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

export function EcosystemCanvas({
  activeSection,
  pulseCount,
}: EcosystemCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetSectionRef = useRef<SectionId>(activeSection);
  const ringsRef = useRef<PulseRing[]>([]);

  useEffect(() => {
    targetSectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    if (pulseCount > 0) {
      ringsRef.current.push({ radius: 24, alpha: 0.14 });
      if (ringsRef.current.length > 3) {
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

    const initial = SECTION_CAMERA[targetSectionRef.current];
    const cam = {
      panX: initial.panX,
      panY: initial.panY,
      mouseX: 0,
      mouseY: 0,
      targetMouseX: 0,
      targetMouseY: 0,
    };

    const onMouseMove = (e: MouseEvent) => {
      cam.targetMouseX = (e.clientX / Math.max(width, 1) - 0.5) * 14;
      cam.targetMouseY = (e.clientY / Math.max(height, 1) - 0.5) * 10;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let rafId = 0;

    const drawGridLayer = (
      step: number,
      offsetX: number,
      offsetY: number,
      lineAlpha: number,
      drawCrosses: boolean
    ) => {
      const startX = -((offsetX % step) + step) % step;
      const startY = -((offsetY % step) + step) % step;

      ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();

      for (let x = startX; x <= width; x += step) {
        const px = Math.round(x) + 0.5;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, height);
      }

      for (let y = startY; y <= height; y += step) {
        const py = Math.round(y) + 0.5;
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
      }
      ctx.stroke();

      if (drawCrosses) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = startX; x <= width; x += step) {
          for (let y = startY; y <= height; y += step) {
            const px = Math.round(x) + 0.5;
            const py = Math.round(y) + 0.5;
            ctx.moveTo(px - 3, py);
            ctx.lineTo(px + 3, py);
            ctx.moveTo(px, py - 3);
            ctx.lineTo(px, py + 3);
          }
        }
        ctx.stroke();
      }
    };

    const renderFrame = (animate: boolean) => {
      const target = SECTION_CAMERA[targetSectionRef.current];
      cam.panX = lerp(cam.panX, target.panX, 0.06);
      cam.panY = lerp(cam.panY, target.panY, 0.06);
      cam.mouseX = lerp(cam.mouseX, cam.targetMouseX, 0.05);
      cam.mouseY = lerp(cam.mouseY, cam.targetMouseY, 0.05);

      ctx.clearRect(0, 0, width, height);

      // Subtle architectural overhead lighting (pure soft white, zero neon)
      const grad = ctx.createRadialGradient(
        width * 0.5 - cam.mouseX * 1.5,
        0,
        20,
        width * 0.5,
        height * 0.15,
        Math.max(width, height) * 0.72
      );
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.04)');
      grad.addColorStop(1, 'rgba(12, 12, 14, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Fine architectural drafting grid (2 subtle depth planes)
      drawGridLayer(
        64,
        cam.panX * 0.35 + cam.mouseX * 0.45,
        cam.panY * 0.35 + cam.mouseY * 0.45,
        0.022,
        false
      );
      drawGridLayer(
        256,
        cam.panX * 0.65 + cam.mouseX * 0.85,
        cam.panY * 0.65 + cam.mouseY * 0.85,
        0.032,
        true
      );

      // Subtle neutral reticle ring on live interactions
      for (let i = ringsRef.current.length - 1; i >= 0; i -= 1) {
        const ring = ringsRef.current[i];
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.5, ring.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${ring.alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ring.radius += 6;
        ring.alpha *= 0.92;
        if (ring.alpha < 0.008) {
          ringsRef.current.splice(i, 1);
        }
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
