import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#08080A] text-[#F4F0E8] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="cinema-vignette-overlay" />
      <div className="film-grain-overlay" />

      <div className="chamfer-frame carbon-panel-amber max-w-md w-full p-8 text-center space-y-5 relative z-10">
        <div className="font-mono text-xs text-[#D9F938] font-bold">
          [ERR // 404 — ROUTE_NOT_INDEXED]
        </div>
        <h1 className="font-display font-extrabold text-6xl text-[#FF4D1C]">
          404
        </h1>
        <p className="text-sm text-[#B6AFA4] leading-relaxed">
          No node exists at{" "}
          <code className="font-mono text-[#F4F0E8]">{location.pathname}</code>{" "}
          in Ahmed Ibrahim&apos;s systems monograph.
        </p>
        <a
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FF4D1C] text-[#08080A] font-mono text-xs font-bold hover:bg-[#ff6238] transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Return to Primary Node</span>
        </a>
      </div>
    </div>
  );
};

export default NotFound;
