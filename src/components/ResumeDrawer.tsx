import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Download,
  ExternalLink,
  FileText,
  Layers,
  X,
} from "lucide-react";
import {
  careerTimeline,
  flagshipSystems,
  getResumeUrl,
  honorPlates,
  llmMasteryPillars,
  profileData,
} from "@/data/portfolioData";

interface ResumeDrawerProps {
  open: boolean;
  onClose: () => void;
}

const ResumeDrawer = ({ open, onClose }: ResumeDrawerProps) => {
  const inlineUrl = getResumeUrl(false);
  const downloadUrl = getResumeUrl(true);
  const [tab, setTab] = useState<"executive" | "pdf">("executive");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[130] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Ahmed Ibrahim Resume Viewer"
            className="w-full max-w-4xl h-[86vh] rounded-2xl bg-[#111116] text-[#F4F0E8] border border-[#F4F0E8]/15 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header Bar */}
            <div className="px-4 sm:px-6 py-3.5 bg-[#16161D] border-b border-[#F4F0E8]/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <FileText size={17} className="text-[#FF4D1C]" />
                <div>
                  <div className="font-mono text-xs font-bold text-[#F4F0E8]">
                    AHMED_IBRAHIM_RESUME.PDF
                  </div>
                  <div className="font-mono text-[10px] text-[#2EE6A6]">
                    ● AUTO-SYNCED • {profileData.employmentStatus}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 font-mono text-xs">
                {/* Dual View Toggle: Live Interactive Dossier vs Raw PDF */}
                <div className="flex items-center p-0.5 rounded-lg bg-[#0B0B0F] border border-[#F4F0E8]/12">
                  <button
                    type="button"
                    onClick={() => setTab("executive")}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors ${
                      tab === "executive"
                        ? "bg-[#D9F938] text-[#08080A]"
                        : "text-[#9E988E] hover:text-[#F4F0E8]"
                    }`}
                  >
                    Live Dossier
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("pdf")}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors ${
                      tab === "pdf"
                        ? "bg-[#D9F938] text-[#08080A]"
                        : "text-[#9E988E] hover:text-[#F4F0E8]"
                    }`}
                  >
                    PDF Embed
                  </button>
                </div>

                <a
                  href={inlineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1F1F29] border border-[#F4F0E8]/12 text-[#F4F0E8] hover:border-[#D9F938]"
                >
                  <ExternalLink size={13} className="text-[#D9F938]" />
                  <span className="hidden sm:inline">Raw PDF</span>
                </a>

                <a
                  href={downloadUrl}
                  download="Ahmed_Ibrahim_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FF4D1C] text-[#08080A] font-bold hover:bg-[#ff6238]"
                >
                  <Download size={13} />
                  <span>Download</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Resume Viewer"
                  className="p-1.5 rounded-lg bg-[#1F1F29] text-[#B6AFA4] hover:text-[#F4F0E8]"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Body: Instant Cross-Device Executive Sheet OR Raw Embedded PDF */}
            {tab === "executive" ? (
              <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6 bg-[#0B0B0F]">
                <div className="pb-5 border-b border-[#F4F0E8]/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F4F0E8]">
                      {profileData.name}
                    </h2>
                    <p className="font-mono text-xs text-[#FF4D1C] font-bold mt-1">
                      {profileData.roleTitle} @ {profileData.company} •{" "}
                      {profileData.roleSpecialization}
                    </p>
                  </div>
                  <div className="font-mono text-[11px] text-[#B6AFA4] sm:text-right space-y-0.5">
                    <div>{profileData.email}</div>
                    <div>
                      {profileData.primaryPhone} • {profileData.location}
                    </div>
                  </div>
                </div>

                {/* Experience */}
                <div className="space-y-3">
                  <div className="font-mono text-xs font-bold text-[#D9F938] flex items-center gap-2">
                    <Briefcase size={13} />
                    <span>EXPERIENCE &amp; RESEARCH</span>
                  </div>
                  <div className="space-y-3">
                    {careerTimeline.slice(0, 3).map((c) => (
                      <div
                        key={c.id}
                        className="p-4 rounded-xl bg-[#121218] border border-[#F4F0E8]/10 space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-sm text-[#F4F0E8]">
                            {c.role} — {c.organization}
                          </span>
                          <span className="font-mono text-[11px] text-[#FF4D1C]">
                            {c.period}
                          </span>
                        </div>
                        <ul className="space-y-1 text-xs text-[#C7C0B5]">
                          {c.achievements.map((a, idx) => (
                            <li key={idx}>• {a}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Flagship Projects */}
                <div className="space-y-3">
                  <div className="font-mono text-xs font-bold text-[#2EE6A6] flex items-center gap-2">
                    <Layers size={13} />
                    <span>FLAGSHIP SYSTEMS</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {flagshipSystems.map((f) => (
                      <div
                        key={f.id}
                        className="p-3.5 rounded-xl bg-[#121218] border border-[#F4F0E8]/10 space-y-1"
                      >
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span className="font-bold text-[#F4F0E8]">
                            {f.title}
                          </span>
                          <span className="text-[#D9F938]">{f.period}</span>
                        </div>
                        <p className="text-[11px] text-[#B6AFA4] leading-snug">
                          {f.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills & Honors */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#121218] border border-[#F4F0E8]/10 space-y-2">
                    <div className="font-mono text-xs font-bold text-[#FF4D1C]">
                      CORE LLM &amp; INFRA ARSENAL
                    </div>
                    {llmMasteryPillars.map((p) => (
                      <div key={p.id} className="text-[11px] text-[#C7C0B5]">
                        <strong className="text-[#F4F0E8]">{p.title}:</strong>{" "}
                        {p.items.map((i) => i.name).join(", ")}
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-[#121218] border border-[#F4F0E8]/10 space-y-2">
                    <div className="font-mono text-xs font-bold text-[#D9F938] flex items-center gap-1.5">
                      <Award size={13} />
                      <span>DISTINCTIONS &amp; CERTIFICATIONS</span>
                    </div>
                    {honorPlates.map((h) => (
                      <div key={h.code} className="text-xs text-[#C7C0B5]">
                        <strong className="text-[#F4F0E8]">{h.title}:</strong>{" "}
                        {h.subtitle}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 bg-[#08080A] relative">
                <object
                  data={inlineUrl}
                  type="application/pdf"
                  className="w-full h-full"
                >
                  <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                    <p className="text-sm text-[#B6AFA4]">
                      Your current browser webview does not render inline PDF
                      plugins—download or open the raw PDF directly:
                    </p>
                    <a
                      href={downloadUrl}
                      download="Ahmed_Ibrahim_Resume.pdf"
                      className="px-5 py-2.5 rounded-xl bg-[#FF4D1C] text-[#08080A] font-mono text-xs font-bold"
                    >
                      Download Ahmed_Ibrahim_Resume.pdf
                    </a>
                  </div>
                </object>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeDrawer;
