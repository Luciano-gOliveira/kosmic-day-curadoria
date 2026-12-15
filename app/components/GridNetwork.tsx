'use client';

import { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
}

export function GridNetwork() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let time = 0;
    const spacing = 44;
    const mouse = { x: -1000, y: -1000, active: false };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.014;

      const cols = Math.ceil(width / spacing) + 3;
      const rows = Math.ceil(height / spacing) + 1;
      const points: Point[][] = Array.from({ length: cols }, () =>
        Array.from({ length: rows }, () => ({ x: 0, y: 0 }))
      );

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const origX = c * spacing;
          const origY = r * spacing;

          const waveX = Math.sin(origY * 0.01 + time) * 2.5;
          const waveY = Math.cos(origX * 0.01 + time) * 2.5;

          let drawX = origX + waveX;
          let drawY = origY + waveY;

          const dx = drawX - mouse.x;
          const dy = drawY - mouse.y;
          const dist = Math.hypot(dx, dy);
          const maxDist = 170;

          if (mouse.active && dist < maxDist) {
            const force = (1 - dist / maxDist) * 14;
            const angle = Math.atan2(dy, dx);
            drawX += Math.cos(angle) * force;
            drawY += Math.sin(angle) * force;
          }

          points[c][r] = { x: drawX, y: drawY };
        }
      }

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const current = points[c][r];
          const dist = Math.hypot(current.x - mouse.x, current.y - mouse.y);
          const nearMouse = mouse.active && dist < 120;
          const alpha = nearMouse ? 0.35 + (1 - dist / 120) * 0.45 : 0.14;

          ctx.strokeStyle = `rgba(244, 243, 238, ${alpha * 0.45})`;
          ctx.lineWidth = 0.6;

          if (c < cols - 1) {
            const right = points[c + 1][r];
            ctx.beginPath();
            ctx.moveTo(current.x, current.y);
            ctx.lineTo(right.x, right.y);
            ctx.stroke();
          }

          if (r < rows - 1) {
            const bottom = points[c][r + 1];
            ctx.beginPath();
            ctx.moveTo(current.x, current.y);
            ctx.lineTo(bottom.x, bottom.y);
            ctx.stroke();
          }

          ctx.fillStyle = `rgba(244, 243, 238, ${alpha})`;
          ctx.beginPath();
          ctx.arc(current.x, current.y, nearMouse ? 1.8 : 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    animationFrameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-95"
      style={{
        WebkitMaskImage:
          'radial-gradient(ellipse 38% 30% at 94% 14%, #000 0%, rgba(0,0,0,0.45) 55%, transparent 80%), radial-gradient(ellipse 34% 26% at 92% 88%, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.25) 55%, transparent 82%)',
        maskImage:
          'radial-gradient(ellipse 38% 30% at 94% 14%, #000 0%, rgba(0,0,0,0.45) 55%, transparent 80%), radial-gradient(ellipse 34% 26% at 92% 88%, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.25) 55%, transparent 82%)',
        WebkitMaskComposite: 'source-over',
        maskComposite: 'add',
      }}
    />
  );
}