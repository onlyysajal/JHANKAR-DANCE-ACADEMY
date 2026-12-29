'use client';

import React, { useEffect, useRef } from 'react';

interface LivingProgramCanvasProps {
  variant: 'dance' | 'zumba' | 'gymnastics';
}

/**
 * 60fps living generative Canvas2D motion art for each program card.
 * ZERO AI stock photos — pure interactive mathematical rhythm visualizations:
 * - dance: Flowing harmonic silk wave ribbons in violet, magenta & gold
 * - zumba: Live pulsing radial soundwave / beat visualizer bars
 * - gymnastics: Graceful counter-rotating orbital pendulum geometry
 */
export function LivingProgramCanvas({ variant }: LivingProgramCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(10, rect.width);
      height = Math.max(10, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const draw = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;

      if (variant === 'dance') {
        // Flowing harmonic silk ribbons
        const ribbons = [
          { color: 'rgba(139, 92, 246, 0.85)', freq: 0.012, amp: 38, speed: 1.5, phase: 0 },
          { color: 'rgba(225, 29, 143, 0.72)', freq: 0.015, amp: 30, speed: 1.9, phase: 1.8 },
          { color: 'rgba(230, 184, 92, 0.78)', freq: 0.01, amp: 44, speed: 1.15, phase: 3.4 },
          { color: 'rgba(34, 229, 138, 0.55)', freq: 0.018, amp: 22, speed: 2.3, phase: 5.0 },
        ];

        for (const r of ribbons) {
          ctx.beginPath();
          ctx.strokeStyle = r.color;
          ctx.lineWidth = 2.4;
          for (let x = 0; x <= width; x += 6) {
            const env = Math.sin((x / width) * Math.PI);
            const y =
              cy +
              Math.sin(x * r.freq + t * r.speed + r.phase) * r.amp * env +
              Math.cos(x * r.freq * 0.5 - t * 0.8) * 14 * env;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }

        // Orbiting luminous nodes
        for (let i = 0; i < 6; i++) {
          const a = t * 0.75 + (i / 6) * Math.PI * 2;
          const ox = cx + Math.cos(a) * Math.min(width, height) * 0.34;
          const oy = cy + Math.sin(a * 2) * Math.min(width, height) * 0.16;
          ctx.beginPath();
          ctx.arc(ox, oy, 3.5, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? '#22E58A' : '#E6B85C';
          ctx.fill();
        }
      } else if (variant === 'zumba') {
        // High-energy live pulsing radial equalizer
        const bars = 32;
        const baseR = Math.min(width, height) * 0.22;
        for (let i = 0; i < bars; i++) {
          const angle = (i / bars) * Math.PI * 2 + t * 0.35;
          const pulse =
            Math.abs(Math.sin(t * 3.8 + i * 0.45)) * 0.7 +
            Math.abs(Math.cos(t * 2.1 - i * 0.3)) * 0.3;
          const len = 14 + pulse * Math.min(width, height) * 0.22;

          const x1 = cx + Math.cos(angle) * baseR;
          const y1 = cy + Math.sin(angle) * baseR;
          const x2 = cx + Math.cos(angle) * (baseR + len);
          const y2 = cy + Math.sin(angle) * (baseR + len);

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.lineWidth = 4;
          ctx.lineCap = 'round';
          ctx.strokeStyle =
            i % 3 === 0 ? '#F97316' : i % 3 === 1 ? '#22E58A' : '#E11D8F';
          ctx.stroke();
        }

        // Pulsing core beat circle
        const beat = 1 + Math.sin(t * 5.2) * 0.08;
        ctx.beginPath();
        ctx.arc(cx, cy, baseR * 0.74 * beat, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(249, 115, 22, 0.16)';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#F97316';
        ctx.stroke();
      } else {
        // Gymnastics: graceful kinetic balance rings & pendulum arcs
        const maxR = Math.min(width, height) * 0.38;
        for (let i = 0; i < 4; i++) {
          const rx = maxR * (0.45 + i * 0.18);
          const ry = rx * (0.42 + Math.sin(t * 0.8 + i) * 0.14);
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * (0.35 + i * 0.12) * (i % 2 === 0 ? 1 : -1));
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.lineWidth = 1.6;
          ctx.strokeStyle =
            i === 0
              ? 'rgba(230, 184, 92, 0.9)'
              : i === 1
              ? 'rgba(196, 181, 253, 0.75)'
              : i === 2
              ? 'rgba(34, 229, 138, 0.65)'
              : 'rgba(255, 255, 255, 0.3)';
          ctx.stroke();

          // Balancing luminous orb riding each ellipse
          const ptAngle = t * (1.2 + i * 0.35) + i * 1.4;
          const px = Math.cos(ptAngle) * rx;
          const py = Math.sin(ptAngle) * ry;
          ctx.beginPath();
          ctx.arc(px, py, 4.2, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? '#E6B85C' : '#22E58A';
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full"
    />
  );
}
