import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, FileText, Menu, X, SunMedium, Moon, Contrast } from "lucide-react";
import { profileData, type PolarityMode } from "@/data/portfolioData";

interface PerimeterHUDProps {
  polarity: PolarityMode;
  onChangePolarity: (mode: PolarityMode) => void;
  onOpenCommand: () => void;
  onOpenResume: () => void;
}

const sections = [
  { id: "hero", code: "01", label: "HERO" },
  { id: "workbench", code: "02", label: "LAB" },
  { id: "llm-stack", code: "03", label: "STACK" },
  { id: "systems", code: "04", label: "SYSTEMS" },
  { id: "career", code: "05", label: "CAREER" },
  { id: "dispatch", code: "06", label: "DISPATCH" },
];

const TOTAL_TICKS = 24;

const PerimeterHUD = ({
  polarity,
  onChangePolarity,
  onOpenCommand,
  onOpenResume,
}: PerimeterHUDProps) => {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrollRatio, setScrollRatio] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollRatio(ratio);

      const probe = window.scrollY + window.innerHeight * 0.34;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && probe >= el.offsetTop) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeTickIndex = Math.min(
    TOTAL_TICKS - 1,
    Math.round(scrollRatio * (TOTAL_TICKS - 1))
  );

  const cyclePolarity = () => {
    const order: PolarityMode[] = ["hybrid", "dark", "light"];
    const next = order[(order.indexOf(polarity) + 1) % order.length];
    onChangePolarity(next);
  };

  const polarityLabel =
    polarity === "hybrid" ? "DUAL" : polarity === "dark" ? "DARK" : "STONE";

  // Automatically invert HUD contrast when scrolling over Warm Archival Stone chapters in DUAL mode
  const isLightMode =
    polarity === "light" ||
    (polarity === "hybrid" &&
      (activeSection === "systems" || activeSection === "career"));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
        isLightMode
          ? "bg-[#F2EDE4]/92 border-[#121110]/15 text-[#121110]"
          : "bg-[#08080A]/86 border-[#F4F0E8]/10 text-[#F4F0E8]"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-3 sm:px-6 flex items-center justify-between gap-2 py-2.5 sm:py-3">
        {/* Left: Lando Norris Stacked Serif + Syne Masthead & Live Role Beacon */}
        <div className="flex items-center gap-3 min-w-0 shrink-0">
          <a
            href="#hero"
            className="flex items-baseline gap-1.5 group focus:outline-none whitespace-nowrap"
          >
            <span className="font-serif italic text-xl sm:text-2xl tracking-normal">
              {profileData.firstName}
            </span>
            <span className="font-display font-extrabold text-sm sm:text-lg tracking-tight uppercase">
              {profileData.lastName}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#FF4D1C] shadow-[0_0_10px_#FF4D1C] group-hover:scale-125 transition-transform shrink-0" />
          </a>

          <div
            className={`hidden 2xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] whitespace-nowrap ${
              isLightMode
                ? "border-[#121110]/20 bg-[#121110] text-[#2EE6A6]"
                : "border-[#2EE6A6]/30 bg-[#2EE6A6]/10 text-[#2EE6A6]"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2EE6A6] animate-pulse shrink-0" />
            <span>DATAQUARTZ • LLMOPS</span>
          </div>
        </div>

        {/* Center: Rauno Freiberg + Anime.js Vernier Tick-Ruler & Section Scrub Bar */}
        <nav
          aria-label="Primary Monograph Sections"
          className={`hidden lg:flex items-center gap-2.5 px-3 py-1.5 rounded-full border whitespace-nowrap shrink-0 ${
            isLightMode
              ? "bg-[#121110] text-[#F4F0E8] border-[#121110]"
              : "bg-[#121217]/95 border-[#F4F0E8]/12 text-[#F4F0E8]"
          }`}
        >
          {/* Graduated Vernier Tick Ruler */}
          <div
            aria-hidden="true"
            className="flex items-center gap-[3px] pr-2 border-r border-[#F4F0E8]/15"
          >
            {Array.from({ length: TOTAL_TICKS }, (_, idx) => {
              const isCurrent = idx === activeTickIndex;
              const isMajor = idx % 4 === 0;
              return (
                <span
                  key={idx}
                  className={`inline-block rounded-full transition-all duration-150 ${
                    isCurrent
                      ? "w-1.5 h-3.5 bg-[#FF4D1C] shadow-[0_0_8px_#FF4D1C]"
                      : isMajor
                        ? "w-[1px] h-2.5 bg-[#F4F0E8] opacity-45"
                        : "w-[1px] h-1.5 bg-[#F4F0E8] opacity-20"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-0.5 font-mono text-[11px]">
            {sections.map((sec) => {
              const active = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`relative px-2.5 py-1 rounded-full transition-colors whitespace-nowrap ${
                    active
                      ? "text-[#08080A] font-bold"
                      : "text-[#F4F0E8]/75 hover:text-[#F4F0E8]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="vernierActiveSection"
                      className="absolute inset-0 rounded-full bg-[#FF4D1C]"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">
                    {sec.code} {sec.label}
                  </span>
                </a>
              );
            })}
          </div>
        </nav>

        {/* Right: Polarity Mode Switch, ⌘K Command Trigger & Auto-Synced Resume */}
        <div className="flex items-center gap-1.5 font-mono text-xs shrink-0">
          <button
            type="button"
            onClick={cyclePolarity}
            title="Switch Polarity Mode (Dual Editorial Chapters / Pure Dark / Warm Stone)"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-colors ${
              isLightMode
                ? "border-[#121110]/20 bg-[#FAF7F2] hover:bg-[#121110]/5"
                : "border-[#F4F0E8]/15 bg-[#15151B] hover:border-[#FF4D1C]/50"
            }`}
          >
            {polarity === "hybrid" ? (
              <Contrast size={13} className="text-[#FF4D1C]" />
            ) : polarity === "dark" ? (
              <Moon size={13} className="text-[#D9F938]" />
            ) : (
              <SunMedium size={13} className="text-[#C2410C]" />
            )}
            <span className="hidden sm:inline text-[11px] font-semibold">
              {polarityLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            title="Open Command Palette (Ctrl+K / ⌘K)"
            className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border transition-colors ${
              isLightMode
                ? "border-[#121110]/20 bg-[#FAF7F2] text-[#121110] hover:bg-[#121110]/5"
                : "border-[#F4F0E8]/15 bg-[#15151B] text-[#F4F0E8] hover:border-[#D9F938]/50"
            }`}
          >
            <Command
              size={12}
              className={isLightMode ? "text-[#C2410C]" : "text-[#D9F938]"}
            />
            <span className="text-[11px] font-semibold">K</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg font-bold text-[11px] bg-[#FF4D1C] text-[#08080A] hover:bg-[#ff6238] shadow-[0_0_20px_rgba(255,77,28,0.35)] transition-transform hover:scale-[1.03]"
          >
            <FileText size={13} />
            <span>RESUME</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className={`lg:hidden p-2 rounded-lg border ${
              isLightMode
                ? "border-[#121110]/20 bg-[#FAF7F2]"
                : "border-[#F4F0E8]/15 bg-[#15151B]"
            }`}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Live Millimeter Scroll-Progress Laser Line */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-current/[0.06] overflow-hidden"
      >
        <div
          className="h-full bg-gradient-to-r from-[#FF4D1C] via-[#F59E0B] to-[#D9F938] transition-[width] duration-75"
          style={{ width: `${Math.round(scrollRatio * 1000) / 10}%` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`lg:hidden border-t overflow-hidden ${
              isLightMode
                ? "bg-[#F2EDE4] border-[#121110]/15 text-[#121110]"
                : "bg-[#0D0D11] border-[#F4F0E8]/10 text-[#F4F0E8]"
            }`}
          >
            <div className="container mx-auto py-4 space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-current/10">
                <span className="text-[#2EE6A6] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#2EE6A6]" />
                  JR. AI ENGINEER @ DATAQUARTZ
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommand();
                  }}
                  className="px-2.5 py-1 rounded border border-current/20"
                >
                  Search (⌘K)
                </button>
              </div>
              {sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg ${
                    activeSection === sec.id
                      ? "bg-[#FF4D1C] text-[#08080A] font-bold"
                      : "hover:bg-current/5"
                  }`}
                >
                  <span>
                    {sec.code} // {sec.label}
                  </span>
                  <span>↗</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default PerimeterHUD;
