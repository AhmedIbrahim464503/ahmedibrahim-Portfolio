import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Github,
  Lock,
  Network,
  ShieldAlert,
} from "lucide-react";
import {
  archiveProjects,
  flagshipSystems,
  type ArchiveProject,
  type PolarityMode,
} from "@/data/portfolioData";

interface FlagshipSystemsIndexProps {
  polarity: PolarityMode;
  onRequestWalkthrough: (subject: string) => void;
}

const archiveCategories: Array<"All" | ArchiveProject["category"]> = [
  "All",
  "RAG & Agents",
  "MCP & Automation",
  "Systems & ML",
];

const FlagshipSystemsIndex = ({
  polarity,
  onRequestWalkthrough,
}: FlagshipSystemsIndexProps) => {
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedNodeStep, setSelectedNodeStep] = useState<Record<string, number>>({});
  const [archiveFilter, setArchiveFilter] = useState<"All" | ArchiveProject["category"]>("All");

  // Warm Archival Topographic Stone in both 'hybrid' (dual chapter) and 'light' modes
  const useStoneChapter = polarity !== "dark";
  const previewProject = flagshipSystems[hoveredIdx] || flagshipSystems[0];

  const filteredArchive =
    archiveFilter === "All"
      ? archiveProjects
      : archiveProjects.filter((p) => p.category === archiveFilter);

  const toggleExpand = (id: string, idx: number) => {
    setHoveredIdx(idx);
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="systems"
      className={`relative py-24 transition-colors duration-500 ${
        useStoneChapter
          ? "stone-surface border-b border-[#121110]/15"
          : "bg-[#0C0C10]/85 text-[#F4F0E8] border-b border-[#F4F0E8]/10"
      }`}
    >
      <div className="container mx-auto relative z-10 space-y-16">
        {/* Chapter Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b ${
            useStoneChapter ? "border-[#121110]/15" : "border-[#F4F0E8]/12"
          }`}
        >
          <div>
            <div
              className={`font-mono text-xs font-bold mb-2 ${
                useStoneChapter ? "text-[#C2410C]" : "text-[#FF4D1C]"
              }`}
            >
              [04 // FLAGSHIP PRODUCTION ARCHITECTURES — HOVER OR CLICK TO INSPECT]
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight">
              Selected{" "}
              <span
                className={`font-serif italic font-normal text-5xl sm:text-7xl ${
                  useStoneChapter ? "text-[#C2410C]" : "text-[#FF4D1C]"
                }`}
              >
                Systems
              </span>
            </h2>
          </div>

          <div className="font-mono text-xs opacity-75 space-y-1 md:text-right">
            <div>06 FLAGSHIP BLUEPRINTS + 10 ARCHIVE REPOS</div>
            <div className={useStoneChapter ? "text-[#C2410C]" : "text-[#2EE6A6]"}>
              ● ZERO BROKEN LINKS • VERIFIED ARCHITECTURE SPECS
            </div>
          </div>
        </div>

        {/* Dennis Snellenberg Remixed Split: Hairline Index Rows + Sticky Live Schematic Preview */}
        <div className="grid lg:grid-cols-12 gap-8 xl:gap-10 items-start">
          {/* Left 7 Columns: Monumental Hairline Rows + Unfolding Blueprint Sheet */}
          <div
            className={`lg:col-span-7 divide-y border-t border-b ${
              useStoneChapter
                ? "divide-[#121110]/15 border-[#121110]/15"
                : "divide-[#F4F0E8]/12 border-[#F4F0E8]/12"
            }`}
          >
            {flagshipSystems.map((sys, idx) => {
              const isExpanded = expandedId === sys.id;
              const isHovered = hoveredIdx === idx;
              const activeNodeIdx = selectedNodeStep[sys.id] ?? 0;
              const currentNode = sys.nodes[activeNodeIdx] || sys.nodes[0];

              return (
                <div key={sys.id} className="transition-colors">
                  <button
                    type="button"
                    data-cursor="inspect"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    onClick={() => toggleExpand(sys.id, idx)}
                    aria-expanded={isExpanded}
                    className={`w-full text-left py-6 px-3 sm:px-4 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group ${
                      isHovered
                        ? useStoneChapter
                          ? "bg-[#C2410C]/[0.07]"
                          : "bg-[#FF4D1C]/[0.08]"
                        : ""
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5 min-w-0 pr-2">
                      <span
                        className={`font-mono text-xs font-bold shrink-0 ${
                          isHovered || isExpanded
                            ? useStoneChapter
                              ? "text-[#C2410C]"
                              : "text-[#FF4D1C]"
                            : "opacity-50"
                        }`}
                      >
                        {sys.index}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display font-extrabold text-xl sm:text-2xl xl:text-[1.7rem] tracking-tight group-hover:translate-x-1 transition-transform">
                          {sys.title}
                        </h3>
                        <p className="text-xs sm:text-sm opacity-75 mt-0.5">
                          {sys.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-end sm:self-center font-mono text-xs">
                      <span className="hidden xl:inline opacity-65">
                        {sys.period}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                          isExpanded
                            ? "bg-[#FF4D1C] text-[#08080A]"
                            : useStoneChapter
                              ? "bg-[#121110]/8 text-[#121110]"
                              : "bg-[#F4F0E8]/10 text-[#F4F0E8]"
                        }`}
                      >
                        <span>{isExpanded ? "CLOSE" : "BLUEPRINT"}</span>
                        <ChevronDown
                          size={13}
                          className={`transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </div>
                  </button>

                  {/* Click-to-Unfold Interactive Orthogonal Architecture Blueprint Drawer */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mx-1 mb-6 p-5 sm:p-6 rounded-2xl bg-[#111115] text-[#F4F0E8] border border-[#2B2825] space-y-5 shadow-2xl">
                          {/* Top Summary & Access Badge */}
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F4F0E8]/10 font-mono text-[11px]">
                            <span className="text-[#D9F938] font-bold">
                              SYSTEM X-RAY // {sys.index} — {sys.domain}
                            </span>
                            <span className="px-2.5 py-0.5 rounded bg-[#FF4D1C]/20 text-[#FF4D1C] font-bold">
                              {sys.accessBadge}
                            </span>
                          </div>

                          <p className="text-xs sm:text-sm text-[#D6CEC2] leading-relaxed">
                            {sys.summary}
                          </p>

                          {/* Interactive 4-Node Orthogonal Architecture Stepper */}
                          <div className="space-y-2.5">
                            <div className="font-mono text-[11px] text-[#9E988E] flex items-center gap-1.5">
                              <Network size={13} className="text-[#FF4D1C]" />
                              <span>
                                INTERACTIVE PIPELINE NODES (CLICK ANY NODE TO
                                INSPECT):
                              </span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                              {sys.nodes.map((node, nIdx) => {
                                const nodeActive = nIdx === activeNodeIdx;
                                return (
                                  <button
                                    key={node.step}
                                    type="button"
                                    onClick={() =>
                                      setSelectedNodeStep((prev) => ({
                                        ...prev,
                                        [sys.id]: nIdx,
                                      }))
                                    }
                                    className={`text-left p-2.5 rounded-xl border transition-all font-mono text-xs ${
                                      nodeActive
                                        ? "bg-[#FF4D1C]/15 border-[#FF4D1C] text-[#F4F0E8]"
                                        : "bg-[#18181F] border-[#F4F0E8]/10 text-[#A8A29E] hover:text-[#F4F0E8]"
                                    }`}
                                  >
                                    <div className="text-[10px] text-[#D9F938] font-bold">
                                      NODE {node.step}
                                    </div>
                                    <div className="font-sans font-bold text-xs mt-0.5 line-clamp-1">
                                      {node.name}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>

                            {/* Focused Node Readout */}
                            <div className="p-3.5 rounded-xl bg-[#09090C] border border-[#F4F0E8]/10 space-y-1">
                              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                                <span className="text-[#2EE6A6] font-bold">
                                  {currentNode.step} // {currentNode.name}
                                </span>
                                <span className="text-[#D9F938]">
                                  {currentNode.tech}
                                </span>
                              </div>
                              <p className="text-xs text-[#C7C0B5] leading-relaxed">
                                {currentNode.role}
                              </p>
                            </div>
                          </div>

                          {/* Bottleneck vs Engineered Solution */}
                          <div className="grid sm:grid-cols-2 gap-3 text-xs">
                            <div className="p-3.5 rounded-xl bg-[#181214] border border-red-500/20 space-y-1">
                              <div className="font-mono text-[11px] font-bold text-red-400 flex items-center gap-1.5">
                                <ShieldAlert size={13} />
                                <span>BOTTLENECK</span>
                              </div>
                              <p className="text-[#D6CEC2] leading-relaxed">
                                {sys.bottleneck}
                              </p>
                            </div>

                            <div className="p-3.5 rounded-xl bg-[#101916] border border-[#2EE6A6]/25 space-y-1">
                              <div className="font-mono text-[11px] font-bold text-[#2EE6A6] flex items-center gap-1.5">
                                <CheckCircle2 size={13} />
                                <span>ARCHITECTURE SOLUTION</span>
                              </div>
                              <p className="text-[#E2DDD5] leading-relaxed">
                                {sys.solution}
                              </p>
                            </div>
                          </div>

                          {/* Stack Pills & Action CTA */}
                          <div className="pt-3 border-t border-[#F4F0E8]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                              {sys.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2.5 py-1 rounded-md bg-[#1A1A22] border border-[#F4F0E8]/10 text-[#D6CEC2]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            {sys.repoUrl ? (
                              <a
                                href={sys.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF4D1C] text-[#08080A] font-mono text-xs font-bold shrink-0 hover:bg-[#ff6238] transition-colors"
                              >
                                <Github size={14} />
                                <span>View Repository</span>
                                <ArrowUpRight size={14} />
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  onRequestWalkthrough(
                                    `Architecture Walkthrough Request: ${sys.title} (${sys.subtitle})`
                                  )
                                }
                                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#D9F938] text-[#08080A] font-mono text-xs font-bold shrink-0 hover:opacity-95 transition-opacity"
                              >
                                <Lock size={13} />
                                <span>Request Walkthrough ↗</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right 5 Columns: Sticky Live Hover Schematic Preview Window */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <motion.div
              key={previewProject.id}
              initial={{ opacity: 0.7, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="chamfer-frame bg-[#111115] text-[#F4F0E8] border border-[#2B2825] p-6 sm:p-7 space-y-5 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="text-[#D9F938] font-bold">
                  LIVE HOVER SCHEMATIC // {previewProject.index}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FF4D1C] text-[#08080A] font-bold">
                  {previewProject.period}
                </span>
              </div>

              <div>
                <div className="font-mono text-[11px] text-[#FF4D1C]">
                  {previewProject.domain}
                </div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                  {previewProject.title}
                </h3>
                <p className="text-xs text-[#B6AFA4] mt-1">
                  {previewProject.subtitle}
                </p>
              </div>

              {/* Orthogonal Flow Strip */}
              <div className="p-4 rounded-xl bg-[#08080A] border border-[#F4F0E8]/12 font-mono text-xs text-[#D9F938] leading-relaxed">
                <div className="text-[10px] text-[#9E988E] mb-1">
                  DATA &amp; INFERENCE TOPOLOGY:
                </div>
                {previewProject.flowLine}
              </div>

              {/* 3 Measured Metrics */}
              <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                {previewProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3 rounded-xl bg-[#18181F] border border-[#F4F0E8]/10"
                  >
                    <div className="text-[10px] text-[#9E988E] line-clamp-1">
                      {m.label}
                    </div>
                    <div className="font-bold text-xs text-[#2EE6A6] mt-1">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#F4F0E8]/10 flex items-center justify-between gap-3 font-mono text-xs">
                <span className="text-[11px] text-[#9E988E] truncate">
                  {previewProject.accessBadge}
                </span>
                {previewProject.repoUrl ? (
                  <a
                    href={previewProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#FF4D1C] font-bold hover:underline shrink-0"
                  >
                    <Github size={14} />
                    <span>GitHub ↗</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onRequestWalkthrough(
                        `Architecture Walkthrough Request: ${previewProject.title}`
                      )
                    }
                    className="text-[#D9F938] font-bold hover:underline shrink-0"
                  >
                    Request Demo ↗
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Aristide-Inspired Compact 10-Project Engineering Archive Vault */}
        <div
          className={`pt-12 border-t space-y-6 ${
            useStoneChapter ? "border-[#121110]/15" : "border-[#F4F0E8]/12"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div
                className={`font-mono text-xs font-bold ${
                  useStoneChapter ? "text-[#C2410C]" : "text-[#D9F938]"
                }`}
              >
                [ENGINEERING ARCHIVE VAULT // 10 ADDITIONAL VERIFIED SYSTEMS]
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                MCP Servers, Edge Vision, Big Data IR &amp; Linux Tooling
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {archiveCategories.map((cat) => {
                const active = archiveFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setArchiveFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg border font-semibold transition-all ${
                      active
                        ? "bg-[#121110] text-[#F4F0E8] border-[#121110]"
                        : useStoneChapter
                          ? "bg-[#FAF7F2] border-[#121110]/15 text-[#121110] hover:border-[#C2410C]"
                          : "bg-[#15151C] border-[#F4F0E8]/12 text-[#B6AFA4] hover:text-[#F4F0E8]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredArchive.map((proj) => (
              <article
                key={proj.title}
                className={`rounded-2xl border p-5 flex flex-col justify-between transition-all ${
                  useStoneChapter
                    ? "bg-[#FAF7F2] border-[#121110]/12 hover:border-[#C2410C] shadow-sm"
                    : "bg-[#121218] border-[#F4F0E8]/10 hover:border-[#FF4D1C]/50"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span
                      className={`px-2 py-0.5 rounded font-bold ${
                        useStoneChapter
                          ? "bg-[#121110] text-[#D9F938]"
                          : "bg-[#1D1D26] text-[#D9F938]"
                      }`}
                    >
                      {proj.highlightMetric}
                    </span>
                    <span className="opacity-60">{proj.period}</span>
                  </div>

                  <h4 className="font-display font-bold text-lg leading-snug">
                    {proj.title}
                  </h4>

                  <p className="text-xs opacity-80 leading-relaxed">
                    {proj.summary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-current/10 space-y-3">
                  <div className="flex flex-wrap gap-1 font-mono text-[10px]">
                    {proj.stack.map((s) => (
                      <span
                        key={s}
                        className={`px-2 py-0.5 rounded ${
                          useStoneChapter
                            ? "bg-[#EAE3D5] text-[#292524]"
                            : "bg-[#1B1B24] text-[#C7C0B5]"
                        }`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-[10px] opacity-60">
                      {proj.accessBadge}
                    </span>
                    {proj.repoUrl ? (
                      <a
                        href={proj.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 font-bold hover:underline ${
                          useStoneChapter ? "text-[#C2410C]" : "text-[#FF4D1C]"
                        }`}
                      >
                        <Github size={13} />
                        <span>Repo ↗</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onRequestWalkthrough(
                            `Project Walkthrough Inquiry: ${proj.title}`
                          )
                        }
                        className={`font-bold hover:underline ${
                          useStoneChapter ? "text-[#121110]" : "text-[#D9F938]"
                        }`}
                      >
                        Inquire ↗
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlagshipSystemsIndex;
