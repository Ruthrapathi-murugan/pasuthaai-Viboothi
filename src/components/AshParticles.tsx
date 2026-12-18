"use client";

import { useEffect, useRef } from "react";

/** Soft drifting specks of holy ash with a few gold sparks, drawn on a canvas. */
export function AshParticles({ density = 70, className = "" }: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type P = { x: number; y: number; r: number; vy: number; a: number; phase: number; gold: boolean };
    let parts: P[] = [];

    const make = (randomY: boolean): P => ({
      x: Math.random() * w,
      y: randomY ? Math.random() * h : h + 10,
      r: Math.random() * 2.2 + 0.4,
      vy: Math.random() * 0.35 + 0.12,
      a: Math.random() * 0.5 + 0.15,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() < 0.14,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((density * w) / 1400) + 20;
      parts = Array.from({ length: count }, () => make(true));
    };

    const tick = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y -= p.vy;
        p.x += Math.sin(time / 1800 + p.phase) * 0.25;
        if (p.y < -10) Object.assign(p, make(false));
        const fade = Math.min(1, p.y / (h * 0.25)) * p.a;
        ctx.beginPath();
        if (p.gold) {
          const twinkle = 0.6 + 0.4 * Math.sin(time / 300 + p.phase);
          ctx.fillStyle = `rgba(255, 214, 102, ${fade * twinkle})`;
          ctx.shadowColor = "rgba(255, 200, 80, 0.9)";
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = `rgba(243, 239, 232, ${fade})`;
          ctx.shadowBlur = 0;
        }
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (running) raf = requestAnimationFrame(tick);
    };

    resize();
    raf = requestAnimationFrame(tick);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      const vis = e.isIntersecting;
      if (vis && !running) {
        running = true;
        raf = requestAnimationFrame(tick);
      } else if (!vis) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [density]);

  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true" />;
}
