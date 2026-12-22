import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Eye,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";
import profileImage from "@/assets/profile.jpg";
import { profileData, type PolarityMode } from "@/data/portfolioData";

interface HeroMonographProps {
  polarity: PolarityMode;
  onOpenResume: () => void;
}

const executiveProofStats = [
  {
    metric: "vLLM + GPUStack",
    label: "COMMERCIAL LLMOPS SAAS",
    detail: "Multi-tenant inference, PagedAttention, metering & billing @ DataQuartz",
    accent: "text-[#FF4D1C]",
  },
  {
    metric: "1.58-Bit {-1,0,+1}",
    label: "TERNARY MULTIMODAL EDGE AI",
    detail: "0.761 AUROC clinical triage distillation • 1.25 MB packed weights",
    accent: "text-[#D9F938]",
  },
  {
    metric: "< 15 ms SLA",
    label: "DISTRIBUTED EVENT FANOUT",
    detail: "Horizontally scaled Nginx + Node.js + Redis Pub/Sub clusters",
    accent: "text-[#2EE6A6]",
  },
  {
    metric: "16+ Systems",
    label: "PRODUCTION AI & MCP HARNESSES",
    detail: "LangGraph state machines, custom MCP servers & hybrid HNSW RAG",
    accent: "text-[#F59E0B]",
  },
];

const HeroMonograph = ({ polarity, onOpenResume }: HeroMonographProps) => {
  const xrayBoxRef = useRef<HTMLDivElement>(null);
  const xrayLayerRef = useRef<HTMLDivElement>(null);
  const [xrayPinned, setXrayPinned] = useState(false);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [pktTime, setPktTime] = useState<string>("PKT");

  const isLight = polarity === "light";

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: profileData.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setPktTime(formatted);
      } catch {
        setPktTime("UTC+5");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const handleXrayMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (xrayPinned) return;
    const box = xrayBoxRef.current;
    const layer = xrayLayerRef.current;
    if (!box || !layer) return;
    const rect = box.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    layer.style.opacity = "1";
    layer.style.clipPath = `circle(145px at ${x}px ${y}px)`;
  };

  const handleXrayLeave = () => {
    if (xrayPinned) return;
    const layer = xrayLayerRef.current;
    if (!layer) return;
    layer.style.opacity = "0";
    layer.style.clipPath = "circle(0px at 50% 50%)";
  };

  const togglePinnedXray = () => {
    const next = !xrayPinned;
    setXrayPinned(next);
    const layer = xrayLayerRef.current;
    if (!layer) return;
    layer.style.opacity = next ? "1" : "0";
    layer.style.clipPath = next
      ? "circle(160% at 50% 50%)"
      : "circle(0px at 50% 50%)";
  };

  const copyChip = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedValue(text);
    setTimeout(() => setCopiedValue(null), 2000);
  };

  return (
    <section
      id="hero"
      className={`relative pt-16 sm:pt-[4.5rem] pb-10 sm:pb-12 border-b transition-colors duration-500 ${
        isLight
          ? "border-[#121110]/12 text-[#121110]"
          : "border-[#F4F0E8]/10 text-[#F4F0E8]"
      }`}
    >
      <div className="container mx-auto relative z-10 space-y-5">
        {/* Top Corner Telemetry Metadata Row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-current/10 font-mono text-[11px]"
        >
          <div className="flex flex-wrap items-center gap-2 opacity-85">
            <span className="text-[#FF4D1C] font-bold">+</span>
            <span>[MONOGRAPH // 2026 EDITION]</span>
            <span className="opacity-40">•</span>
            <span className="text-[#FF4D1C] font-semibold">
              JUNIOR AI ENGINEER @ DATAQUARTZ
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3 opacity-70">
            <span>{profileData.coordinates}</span>
            <span className="opacity-40">|</span>
            <span>GOLD MEDALIST • NUST SEECS &apos;27</span>
          </div>
        </motion.div>

        {/* Balanced 8 / 4 Widescreen Grid — Fits 100% Above the Fold on 700px Laptop Viewports */}
        <div className="grid lg:grid-cols-12 gap-6 xl:gap-8 lg:items-stretch">
          {/* Left 8 Columns: Symmetrical Flex Stack */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 flex flex-col justify-between gap-4 min-w-0"
          >
            <h1 className="font-display font-extrabold text-[1.55rem] sm:text-4xl lg:text-[2.55rem] xl:text-[2.95rem] tracking-tight leading-[1.05] break-words -mt-0.5">
              ENGINEERING{" "}
              <span
                className="font-serif italic font-normal text-[2.05rem] sm:text-5xl lg:text-[3.2rem] xl:text-[3.7rem] text-[#FF4D1C] whitespace-nowrap"
                style={{
                  textShadow: isLight
                    ? "none"
                    : "0 0 38px rgba(255, 77, 28, 0.3)",
                }}
              >
                Production LLMs
              </span>
              , INFERENCE ENGINES &amp; HARNESSES.
            </h1>

            {/* Minh Pham Remixed Dual-Layer Cursor X-Ray Spotlight Surface */}
            <div
              ref={xrayBoxRef}
              onMouseMove={handleXrayMove}
              onMouseLeave={handleXrayLeave}
              onClick={togglePinnedXray}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  togglePinnedXray();
                }
              }}
              aria-label="Architectural Manifesto — hover or click to toggle under-the-hood X-Ray telemetry"
              className={`relative rounded-2xl border p-4 sm:px-5 sm:py-4 cursor-crosshair overflow-hidden select-none transition-colors ${
                isLight
                  ? "bg-[#FAF7F2]/90 border-[#121110]/15 shadow-md"
                  : "bg-[#111116]/80 border-[#F4F0E8]/15 backdrop-blur-md shadow-xl"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] mb-1.5">
                <span className="opacity-70 flex items-center gap-1.5">
                  <ScanSearch size={13} className="text-[#FF4D1C]" />
                  <span>
                    ARCHITECTURAL MANIFESTO // SWEEP CURSOR OR CLICK FOR X-RAY
                  </span>
                </span>
                <span
                  className={`px-2 py-0.5 rounded font-bold ${
                    xrayPinned
                      ? "bg-[#FF4D1C] text-[#08080A]"
                      : isLight
                        ? "bg-[#121110] text-[#D9F938]"
                        : "bg-[#D9F938]/15 text-[#D9F938]"
                  }`}
                >
                  {xrayPinned ? "◉ X-RAY LOCKED" : "◉ LIVE X-RAY LENS"}
                </span>
              </div>

              <p
                className={`text-xs sm:text-[15px] leading-relaxed ${
                  isLight ? "text-[#292524]" : "text-[#DED8CE]"
                }`}
              >
                I architect commercial LLM inference &amp; compute SaaS
                platforms, open-weights serving clusters, stateful agent
                harnesses &amp; custom MCP runtimes, 1.58-bit ternary edge
                models, and citation-verified multimodal hybrid RAG systems
                built for real production loads.
              </p>

              {/* Hidden Telemetry Truth Layer Revealed via Cursor Mask */}
              <div
                ref={xrayLayerRef}
                aria-hidden={!xrayPinned}
                className="absolute inset-0 p-4 sm:px-5 sm:py-4 pointer-events-none transition-opacity duration-150 flex flex-col justify-between"
                style={{
                  background:
                    "linear-gradient(135deg, #FF4D1C 0%, #F59E0B 100%)",
                  color: "#08080A",
                  opacity: 0,
                  clipPath: "circle(0px at 50% 50%)",
                }}
              >
                <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                  <span>UNDER-THE-HOOD PRODUCTION SPEC // VERIFIED</span>
                  <span>DATAQUARTZ • SEECS</span>
                </div>
                <div className="font-mono text-[11px] sm:text-xs font-bold leading-snug space-y-0.5">
                  <div>
                    → Serving Runtimes: vLLM • GPUStack • Continuous Batching •
                    PagedAttention • FP8/AWQ/1.58b
                  </div>
                  <div>
                    → Models &amp; Harnesses: Qwen / Llama / DeepSeek MoE • MCP
                    Servers • OpenClaw • LangGraph
                  </div>
                  <div>
                    → Measured Scale: Multi-Tenant Billing • BGE-M3 + pgvector
                    HNSW • &lt;15ms 100k WebSockets
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Controls Group: Contact Chips + Action Buttons */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                {[
                  { icon: Phone, text: profileData.primaryPhone },
                  { icon: Phone, text: profileData.secondaryPhone },
                  { icon: Mail, text: profileData.email },
                ].map((item) => {
                  const Icon = item.icon;
                  const isCopied = copiedValue === item.text;
                  return (
                    <button
                      key={item.text}
                      type="button"
                      onClick={() => copyChip(item.text)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
                        isLight
                          ? "bg-[#FAF7F2] border-[#121110]/15 hover:border-[#C2410C]"
                          : "bg-[#121217]/80 border-[#F4F0E8]/12 hover:border-[#FF4D1C]/60"
                      }`}
                    >
                      <Icon size={11} className="text-[#FF4D1C]" />
                      <span className="truncate max-w-[205px] sm:max-w-none">
                        {item.text}
                      </span>
                      {isCopied ? (
                        <Check size={11} className="text-[#2EE6A6]" />
                      ) : (
                        <Copy size={10} className="opacity-50" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="#systems"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm bg-gradient-to-r from-[#FF4D1C] to-[#F59E0B] text-[#08080A] shadow-[0_10px_28px_-8px_rgba(255,77,28,0.55)] hover:scale-[1.03] transition-transform"
                >
                  <span>Inspect Flagship Systems</span>
                  <ArrowUpRight size={16} />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm border transition-all hover:scale-[1.02] ${
                    isLight
                      ? "bg-[#121110] text-[#F4F0E8] border-[#121110]"
                      : "bg-[#15151B]/80 text-[#F4F0E8] border-[#F4F0E8]/22 hover:border-[#D9F938]/60"
                  }`}
                >
                  <Eye size={15} className="text-[#D9F938]" />
                  <span>Live Resume.pdf</span>
                </button>

                <a
                  href="#workbench"
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full font-mono text-xs border transition-colors ${
                    isLight
                      ? "border-[#121110]/20 hover:bg-[#121110]/5"
                      : "border-[#F4F0E8]/15 hover:border-[#FF4D1C]/50 text-[#B6AFA4] hover:text-[#F4F0E8]"
                  }`}
                >
                  <FileText size={13} className="text-[#FF4D1C]" />
                  <span>vLLM Oscilloscope ↓</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right 4 Columns: Natural 4:5 Portrait Proportion — Zero Vertical Cutoff on Laptop Screens */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col min-w-0"
          >
            <div className="chamfer-frame carbon-panel-amber h-full flex flex-col justify-between p-3 text-[#F4F0E8] gap-2 relative overflow-hidden group">
              {/* Top Hardware Spec Bezel */}
              <div className="px-1.5 flex items-center justify-between font-mono text-[10px]">
                <span className="inline-flex items-center gap-1.5 text-[#D9F938] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2EE6A6] animate-pulse" />
                  ARCHITECT // AHMED IBRAHIM
                </span>
                <span className="inline-flex items-center gap-1 text-[#F59E0B] font-semibold">
                  <ShieldCheck size={12} />
                  <span>AI SYSTEMS</span>
                </span>
              </div>

              {/* Compact 4:5 Cinema-Graded Portrait Stage (Fits 100% Inside 700px Laptop Viewport) */}
              <div className="relative rounded-xl overflow-hidden border border-[#F59E0B]/30 bg-[#08080A] flex-1 min-h-[320px] sm:min-h-[350px] lg:min-h-[330px]">
                <img
                  src={profileImage}
                  alt="Ahmed Ibrahim — Junior AI Engineer & LLMOps Architect"
                  className="w-full h-full object-cover object-[50%_10%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  style={{
                    filter: "contrast(1.07) saturate(0.88) brightness(0.95)",
                  }}
                />

                {/* Cinema Studio Key-Light & Warm Rim-Light Color-Grading Passes */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at 52% 34%, transparent 38%, rgba(8, 8, 10, 0.6) 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none mix-blend-soft-light"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255, 77, 28, 0.22) 0%, transparent 45%, rgba(245, 158, 11, 0.18) 100%)",
                  }}
                />

                {/* Architectural Corner Reticle Brackets */}
                <div
                  aria-hidden="true"
                  className="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#FF4D1C]/80 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#D9F938]/80 pointer-events-none"
                />

                {/* Top Floating Live Islamabad Clock Chip */}
                <div className="absolute top-2.5 left-7 right-7 flex items-center justify-between gap-1.5 pointer-events-none font-mono text-[10px]">
                  <span className="px-2 py-0.5 rounded bg-[#08080A]/75 backdrop-blur-md border border-[#F4F0E8]/15 text-[#F4F0E8]">
                    DATAQUARTZ
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#08080A]/75 backdrop-blur-md border border-[#FF4D1C]/40 text-[#FF4D1C] font-bold tabular-nums">
                    {pktTime} PKT
                  </span>
                </div>

                {/* Seamless Obsidian Bottom Dissolve + Executive Overlay */}
                <div
                  className="absolute inset-x-0 bottom-0 pt-14 pb-3 px-3.5 flex flex-col justify-end"
                  style={{
                    background:
                      "linear-gradient(to top, #08080A 0%, rgba(8, 8, 10, 0.9) 36%, rgba(8, 8, 10, 0.28) 68%, transparent 100%)",
                  }}
                >
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-mono text-[9.5px] font-bold text-[#D9F938] tracking-wider uppercase">
                        JUNIOR AI ENGINEER @ DATAQUARTZ
                      </div>
                      <h2 className="font-display font-extrabold text-xl text-[#F4F0E8] leading-tight mt-0.5 truncate">
                        {profileData.name}
                      </h2>
                      <p className="font-mono text-[10px] text-[#C7C0B5] mt-0.5 truncate">
                        vLLM Serving • Agent Harnesses • RAG
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <a
                        href={profileData.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub Profile"
                        className="p-2 rounded-lg bg-[#16161D]/90 border border-[#F4F0E8]/15 hover:border-[#FF4D1C] text-[#F4F0E8] transition-colors"
                      >
                        <Github size={14} className="text-[#FF4D1C]" />
                      </a>
                      <a
                        href={profileData.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn Profile"
                        className="p-2 rounded-lg bg-[#16161D]/90 border border-[#F4F0E8]/15 hover:border-[#D9F938] text-[#F4F0E8] transition-colors"
                      >
                        <Linkedin size={14} className="text-[#D9F938]" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Compact 4-Cell Executive Proof Bar — Also Fits Inside First Screen */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className={`grid sm:grid-cols-2 lg:grid-cols-4 rounded-xl border overflow-hidden divide-y sm:divide-y-0 sm:divide-x ${
            isLight
              ? "bg-[#FAF7F2]/90 border-[#121110]/15 divide-[#121110]/12"
              : "bg-[#0E0E13]/85 border-[#F4F0E8]/12 divide-[#F4F0E8]/10 backdrop-blur-md"
          }`}
        >
          {executiveProofStats.map((stat) => (
            <div key={stat.label} className="px-4 py-3 space-y-0.5">
              <div className="font-mono text-[9.5px] opacity-65 tracking-wider">
                {stat.label}
              </div>
              <div
                className={`font-display font-extrabold text-lg sm:text-xl ${
                  isLight ? "text-[#C2410C]" : stat.accent
                }`}
              >
                {stat.metric}
              </div>
              <p className="text-[11px] opacity-75 leading-snug line-clamp-2">
                {stat.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroMonograph;
