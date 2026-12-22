import { useEffect, useState } from "react";
import CinemaMotionCanvas from "@/components/CinemaMotionCanvas";
import PerimeterHUD from "@/components/PerimeterHUD";
import HeroMonograph from "@/components/HeroMonograph";
import InferenceWorkbench from "@/components/InferenceWorkbench";
import LLMArchitectureMatrix from "@/components/LLMArchitectureMatrix";
import FlagshipSystemsIndex from "@/components/FlagshipSystemsIndex";
import CareerMonograph from "@/components/CareerMonograph";
import CommandPortalFooter from "@/components/CommandPortalFooter";
import CommandPaletteModal from "@/components/CommandPaletteModal";
import ResumeDrawer from "@/components/ResumeDrawer";
import type { PolarityMode } from "@/data/portfolioData";

const POLARITY_STORAGE_KEY = "ahmed-monograph-polarity";

const Index = () => {
  const [polarity, setPolarity] = useState<PolarityMode>(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem(POLARITY_STORAGE_KEY);
      if (saved === "hybrid" || saved === "dark" || saved === "light") {
        return saved;
      }
    }
    return "hybrid";
  });

  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [prefilledSubject, setPrefilledSubject] = useState("");

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(POLARITY_STORAGE_KEY, polarity);
    } catch {
      // ignore storage restrictions
    }
  }, [polarity]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, []);

  const handlePrefillInquiry = (subject: string) => {
    setPrefilledSubject(subject);
    const formEl =
      document.getElementById("dispatch-form") ||
      document.getElementById("dispatch");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className={`min-h-screen relative overflow-x-hidden transition-colors duration-500 ${
        polarity === "light"
          ? "bg-[#F2EDE4] text-[#121110]"
          : "bg-[#08080A] text-[#F4F0E8]"
      }`}
    >
      {/* 60fps Cinema Motion Graphics + 35mm Film-Grain Color-Grading Pass */}
      <CinemaMotionCanvas polarity={polarity} />

      {/* Top Perimeter HUD + Vernier Tick-Ruler Minimap */}
      <PerimeterHUD
        polarity={polarity}
        onChangePolarity={setPolarity}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Six Monograph Chapters */}
      <main className="relative z-10">
        <HeroMonograph
          polarity={polarity}
          onOpenResume={() => setResumeOpen(true)}
        />
        <InferenceWorkbench polarity={polarity} />
        <LLMArchitectureMatrix polarity={polarity} />
        <FlagshipSystemsIndex
          polarity={polarity}
          onRequestWalkthrough={handlePrefillInquiry}
        />
        <CareerMonograph
          polarity={polarity}
          onSelectOffering={handlePrefillInquiry}
        />
      </main>

      <CommandPortalFooter
        polarity={polarity}
        prefilledSubject={prefilledSubject}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Global Overlays: ⌘K Spotlight & Live Auto-Synced Resume Viewer */}
      <CommandPaletteModal
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
        onChangePolarity={setPolarity}
        onRequestWalkthrough={handlePrefillInquiry}
      />
      <ResumeDrawer open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
};

export default Index;
