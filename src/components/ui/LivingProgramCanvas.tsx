'use client';

import React, { useEffect, useRef } from 'react';

interface LivingProgramCanvasProps {
  variant: 'dance' | 'zumba' | 'gymnastics';
}

/**
 * 60fps living generative Canvas2D motion art — automatically pauses when
 * scrolled offscreen via IntersectionObserver so scrolling stays butter-smooth!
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
    let isVisible = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(10, rect.width);
      height = Math.max(10, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (timeMs: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;

      if (variant === 'dance') {
        const ribbons = [
          { color: 'rgba(139, 92, 246, 0.85)', freq: 0.012, amp: 38, speed: 1.4, phase: 0 },
          { color: 'rgba(225, 29, 143, 0.72)', freq: 0.015, amp: 30, speed: 1.8, phase: 1.8 },
          { color: 'rgba(230, 184, 92, 0.8)', freq: 0.01, amp: 42, speed: 1.1, phase: 3.4 },
        ];
        for (const r of ribbons) {
          ctx.beginPath();
          ctx.strokeStyle = r.color;
          ctx.lineWidth = 2.4;
          for (let x = 0; x <= width; x += 10) {
            const env = Math.sin((x / width) * Math.PI);
            const y = cy + Math.sin(x * r.freq + t * r.speed + r.phase) * r.amp * env;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else if (variant === 'zumba') {
        const bars = 24;
        const baseR = Math.min(width, height) * 0.22;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        for (let i = 0; i < bars; i++) {
          const angle = (i / bars) * Math.PI * 2 + t * 0.35;
          const pulse = Math.abs(Math.sin(t * 3.6 + i * 0.5));
          const len = 14 + pulse * Math.min(width, height) * 0.2;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(angle) * baseR, cy + Math.sin(angle) * baseR);
          ctx.lineTo(cx + Math.cos(angle) * (baseR + len), cy + Math.sin(angle) * (baseR + len));
          ctx.strokeStyle = i % 3 === 0 ? '#F97316' : i % 3 === 1 ? '#22E58A' : '#E11D8F';
          ctx.stroke();
        }
      } else {
        const maxR = Math.min(width, height) * 0.38;
        for (let i = 0; i < 4; i++) {
          const rx = maxR * (0.45 + i * 0.18);
          const ry = rx * (0.42 + Math.sin(t * 0.8 + i) * 0.12);
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * (0.32 + i * 0.12) * (i % 2 === 0 ? 1 : -1));
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = i === 0 ? '#E6B85C' : i === 1 ? '#C4B5FD' : '#22E58A';
          ctx.stroke();
          const a = t * (1.1 + i * 0.3) + i * 1.4;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * rx, Math.sin(a) * ry, 4, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? '#E6B85C' : '#22E58A';
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible && !rafId) {
          resize();
          rafId = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.05 }
    );

    resize();
    observer.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      isVisible = false;
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [variant]);

  return <canvas ref={canvasRef} aria-hidden="true" className="h-full w-full" />;
}
