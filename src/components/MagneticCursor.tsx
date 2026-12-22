import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "interactive" | "inspect";

const MagneticCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<CursorMode>("default");
  const [mode, setMode] = useState<CursorMode>("default");
  const [isCoarse, setIsCoarse] = useState(false);

  useEffect(() => {
    const coarseMql = window.matchMedia("(pointer: coarse)");
    if (coarseMql.matches) {
      setIsCoarse(true);
      return;
    }

    const pos = { x: -100, y: -100, rx: -100, ry: -100 };
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      let nextMode: CursorMode = "default";
      if (target) {
        if (target.closest("[data-cursor='inspect']")) {
          nextMode = "inspect";
        } else if (
          target.closest("a, button, input, textarea, select, [role='button']")
        ) {
          nextMode = "interactive";
        }
      }

      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const tick = () => {
      pos.rx += (pos.x - pos.rx) * 0.18;
      pos.ry += (pos.y - pos.ry) * 0.18;

      if (ringRef.current) {
        const halfW = modeRef.current === "inspect" ? 44 : modeRef.current === "interactive" ? 22 : 15;
        const halfH = modeRef.current === "inspect" ? 16 : halfW;
        ringRef.current.style.transform = `translate3d(${pos.rx - halfW}px, ${pos.ry - halfH}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (isCoarse) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9999] pointer-events-none w-1.5 h-1.5 rounded-full bg-[#FF4D1C] shadow-[0_0_10px_#FF4D1C]"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[9998] pointer-events-none flex items-center justify-center transition-[width,height,background-color,border-color,border-radius] duration-200 ease-out ${
          mode === "inspect"
            ? "w-[88px] h-[32px] rounded-full bg-[#FF4D1C] text-[#08080A] border border-[#FF4D1C] shadow-[0_8px_24px_rgba(255,77,28,0.45)]"
            : mode === "interactive"
              ? "w-[44px] h-[44px] rounded-full border border-[#FF4D1C]/80 bg-[#FF4D1C]/10"
              : "w-[30px] h-[30px] rounded-full border border-[#F4F0E8]/30 bg-transparent"
        }`}
      >
        {mode === "inspect" && (
          <span className="font-mono text-[10px] font-bold tracking-wider uppercase">
            INSPECT ↗
          </span>
        )}
      </div>
    </>
  );
};

export default MagneticCursor;
