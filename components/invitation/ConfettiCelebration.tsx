"use client";

import { useEffect, useRef, type ReactElement } from "react";

interface ConfettiCelebrationProps {
  readonly burstKey: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  alpha: number;
}

const PASTEL_COLORS: readonly string[] = [
  "#F4A7B9",
  "#D6B16A",
  "#E6DAF4",
  "#FBF0CC",
  "#FAE0D2",
  "#C94A7C",
];

export function ConfettiCelebration({
  burstKey,
}: ConfettiCelebrationProps): ReactElement {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (burstKey <= 0) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Particle[] = Array.from({ length: 85 }, (_, index) => {
      const spreadAngle =
        -Math.PI / 2 + (Math.random() - 0.5) * (Math.PI * 0.85);
      const speed = 5 + Math.random() * 9;

      return {
        x: canvas.width * (0.25 + (index % 3) * 0.25 + (Math.random() - 0.5) * 0.1),
        y: canvas.height * 0.65,
        vx: Math.cos(spreadAngle) * speed,
        vy: Math.sin(spreadAngle) * speed - 2,
        size: 5 + Math.random() * 5,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
        color: PASTEL_COLORS[index % PASTEL_COLORS.length] ?? "#F4A7B9",
        alpha: 1,
      };
    });

    let animationFrameId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let activeCount = 0;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.vx *= 0.99;
        p.rotation += p.rotationSpeed;
        p.alpha = Math.max(0, p.alpha - 0.008);

        if (p.alpha > 0.01 && p.y < canvas.height + 30) {
          activeCount += 1;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.6);
          ctx.restore();
        }
      }

      if (activeCount > 0) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    animationFrameId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [burstKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
