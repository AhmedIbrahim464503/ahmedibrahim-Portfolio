import { useEffect, useRef } from "react";
import type { PolarityMode } from "@/data/portfolioData";

interface CinemaMotionCanvasProps {
  polarity: PolarityMode;
}

interface SignalPulse {
  horizontal: boolean;
  lane: number;
  pos: number;
  speed: number;
  len: number;
  color: string;
}

const CinemaMotionCanvas = ({ polarity }: CinemaMotionCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const polarityRef = useRef<PolarityMode>(polarity);

  useEffect(() => {
    polarityRef.current = polarity;
  }, [polarity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId = 0;

    const pointer = {
      x: width * 0.68,
      y: height * 0.32,
      tx: width * 0.68,
      ty: height * 0.32,
      scrollY: window.scrollY,
      scrollVel: 0,
    };

    const gridSize = 96;
    const palette = ["#FF4D1C", "#F59E0B", "#D9F938", "#2EE6A6"];

    const pulses: SignalPulse[] = Array.from({ length: 18 }, (_, i) => ({
      horizontal: i % 2 === 0,
      lane: (Math.floor(Math.random() * 14) + 1) * gridSize,
      pos: Math.random() * 1600,
      speed: 1.3 + Math.random() * 2.3,
      len: 75 + Math.random() * 130,
      color: palette[i % palette.length],
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
    };

    const onScroll = () => {
      const next = window.scrollY;
      pointer.scrollVel = Math.max(-35, Math.min(35, next - pointer.scrollY));
      pointer.scrollY = next;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let time = 0;

    const render = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }

      time += prefersReduced ? 0.002 : 0.011;
      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;
      pointer.scrollVel *= 0.92;

      const isLightGlobal = polarityRef.current === "light";
      ctx.clearRect(0, 0, width, height);

      // 1. Anamorphic Tungsten-Amber & Signal-Vermilion Volumetric Light Waves
      const primaryRadius = Math.max(width, height) * 0.5;
      const g1 = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        12,
        pointer.x,
        pointer.y,
        primaryRadius
      );
      if (isLightGlobal) {
        g1.addColorStop(0, "rgba(255, 77, 28, 0.10)");
        g1.addColorStop(0.45, "rgba(245, 158, 11, 0.05)");
        g1.addColorStop(1, "rgba(242, 237, 228, 0)");
      } else {
        g1.addColorStop(0, "rgba(255, 77, 28, 0.15)");
        g1.addColorStop(0.42, "rgba(245, 158, 11, 0.065)");
        g1.addColorStop(1, "rgba(8, 8, 10, 0)");
      }
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const orb2X = width * 0.22 + Math.cos(time * 0.65) * 150;
      const orb2Y = height * 0.72 + Math.sin(time * 0.48) * 110;
      const g2 = ctx.createRadialGradient(
        orb2X,
        orb2Y,
        20,
        orb2X,
        orb2Y,
        Math.max(width, height) * 0.42
      );
      if (isLightGlobal) {
        g2.addColorStop(0, "rgba(194, 65, 12, 0.06)");
        g2.addColorStop(1, "rgba(242, 237, 228, 0)");
      } else {
        g2.addColorStop(0, "rgba(217, 249, 56, 0.06)");
        g2.addColorStop(0.5, "rgba(46, 230, 166, 0.03)");
        g2.addColorStop(1, "rgba(8, 8, 10, 0)");
      }
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // 2. Architectural Hairline Blueprint Grid + Registration Reticles
      ctx.strokeStyle = isLightGlobal
        ? "rgba(18, 17, 16, 0.04)"
        : "rgba(244, 240, 232, 0.026)";
      ctx.lineWidth = 1;

      for (let x = gridSize; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = gridSize; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Subtle '+' Crosshairs at Sparse Grid Intersections
      ctx.strokeStyle = isLightGlobal
        ? "rgba(194, 65, 12, 0.16)"
        : "rgba(255, 77, 28, 0.16)";
      for (let x = gridSize * 2; x < width; x += gridSize * 3) {
        for (let y = gridSize * 2; y < height; y += gridSize * 3) {
          ctx.beginPath();
          ctx.moveTo(x - 4, y);
          ctx.lineTo(x + 4, y);
          ctx.moveTo(x, y - 4);
          ctx.lineTo(x, y + 4);
          ctx.stroke();
        }
      }

      // 3. Breathing Topographic Loss-Landscape Isolines (Cursor & Scroll Coupled)
      const waveCount = 7;
      for (let i = 1; i <= waveCount; i++) {
        ctx.beginPath();
        const baseY = height * 0.12 + i * (height / (waveCount + 1));
        for (let x = 0; x <= width; x += 22) {
          const dist = Math.hypot(x - pointer.x, baseY - pointer.y);
          const pull = Math.max(0, 1 - dist / 400) * 26;
          const y =
            baseY +
            Math.sin(x * 0.0032 + time + i * 0.65) * 24 +
            Math.cos(x * 0.0075 - time * 0.78) * 11 -
            pull +
            pointer.scrollVel * 0.35;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const isAccentWave = i % 3 === 0;
        ctx.strokeStyle = isLightGlobal
          ? isAccentWave
            ? "rgba(194, 65, 12, 0.13)"
            : "rgba(18, 17, 16, 0.055)"
          : isAccentWave
            ? "rgba(255, 90, 38, 0.13)"
            : "rgba(244, 240, 232, 0.048)";
        ctx.lineWidth = isAccentWave ? 1.2 : 1;
        ctx.stroke();
      }

      // 4. Live Orthogonal Neural / Token Signal Packets Along Blueprint Lanes
      if (!prefersReduced) {
        for (const p of pulses) {
          p.pos += p.speed + Math.abs(pointer.scrollVel) * 0.06;
          const maxBound = (p.horizontal ? width : height) + p.len;
          if (p.pos > maxBound) {
            p.pos = -p.len;
            const maxLanes = Math.max(
              2,
              Math.floor((p.horizontal ? height : width) / gridSize)
            );
            p.lane = (Math.floor(Math.random() * (maxLanes - 1)) + 1) * gridSize;
          }

          if (p.horizontal) {
            const grad = ctx.createLinearGradient(p.pos - p.len, p.lane, p.pos, p.lane);
            grad.addColorStop(0, "transparent");
            grad.addColorStop(1, isLightGlobal ? "#C2410C" : p.color);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(p.pos - p.len, p.lane);
            ctx.lineTo(p.pos, p.lane);
            ctx.stroke();
          } else {
            const grad = ctx.createLinearGradient(p.lane, p.pos - p.len, p.lane, p.pos);
            grad.addColorStop(0, "transparent");
            grad.addColorStop(1, isLightGlobal ? "#C2410C" : p.color);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(p.lane, p.pos - p.len);
            ctx.lineTo(p.lane, p.pos);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
      />
      <div aria-hidden="true" className="cinema-vignette-overlay" />
      <div aria-hidden="true" className="film-grain-overlay" />
    </>
  );
};

export default CinemaMotionCanvas;
