import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Terminal } from "lucide-react";
import {
  kineticTickerItems,
  llmMasteryPillars,
  type PolarityMode,
} from "@/data/portfolioData";

interface LLMArchitectureMatrixProps {
  polarity: PolarityMode;
}

interface HarnessScenario {
  id: string;
  tab: string;
  prompt: string;
  verdict: string;
  steps: { tag: string; ms: string; trace: string }[];
}

const harnessScenarios: HarnessScenario[] = [
  {
    id: "vllm-saas",
    tab: "01. Multi-Tenant vLLM SaaS",
    prompt:
      "Serve concurrent tenant open-weights requests without KV-cache fragmentation or billing drift.",
    verdict:
      "SLA VERIFIED // Sub-20ms TTFT • Zero KV OOMs • Real-Time Tenant Token Ledger",
    steps: [
      {
        tag: "GATEWAY.AUTH",
        ms: "1.4 ms",
        trace:
          "Validated OAuth2/HMAC API key quota & mounted tenant rate-limit bucket in Redis.",
      },
      {
        tag: "GPUSTACK.SCHED",
        ms: "3.1 ms",
        trace:
          "Routed to least-saturated replica across heterogeneous Linux GPU nodes with prefix-cache affinity.",
      },
      {
        tag: "vLLM.PAGED_KV",
        ms: "14.8 ms",
        trace:
          "Executed chunked prefill + FP8 PagedAttention Continuous Batching at 168+ tok/s.",
      },
      {
        tag: "BILLING.COMMIT",
        ms: "0.9 ms",
        trace:
          "Streamed SSE tokens & committed exact prompt/completion token usage to PostgreSQL billing ledger.",
      },
    ],
  },
  {
    id: "agent-harness",
    tab: "02. Agent Harness & MCP",
    prompt:
      "Orchestrate an autonomous multi-tool agent harness with custom MCP servers and human approval gates.",
    verdict:
      "HARNESS VERIFIED // Deterministic Pydantic Contract • Rollback Checkpoint Ready",
    steps: [
      {
        tag: "HARNESS.MOUNT",
        ms: "2.0 ms",
        trace:
          "Initialized isolated working environment, compacted context window & discovered MCP JSON-RPC tools.",
      },
      {
        tag: "LANGGRAPH.STEP",
        ms: "8.4 ms",
        trace:
          "Persisted durable state checkpoint #17 before invoking external REST & document parser tools.",
      },
      {
        tag: "HITL.GOVERNANCE",
        ms: "1.8 ms",
        trace:
          "Evaluated confidence (0.94) against Legal/Finance policy gate & validated strict Pydantic schema.",
      },
      {
        tag: "ARTIFACT.EMIT",
        ms: "4.5 ms",
        trace:
          "Compiled verified output with full audit lineage and zero ungrounded tool side-effects.",
      },
    ],
  },
  {
    id: "ternary-edge",
    tab: "03. 1.58-Bit Ternary Edge",
    prompt:
      "Deploy clinical multimodal triage on offline rural hardware without dedicated GPUs.",
    verdict:
      "EDGE VERIFIED // 1.58-Bit {-1,0,+1} Weights • 0.761 AUROC • ECE 0.051 Calibrated",
    steps: [
      {
        tag: "DISTILL.LOAD",
        ms: "1.1 ms",
        trace:
          "Mapped Bio_ClinicalBERT teacher logits into packed {-1, 0, +1} ternary student tensors.",
      },
      {
        tag: "INT_ADD.KERNEL",
        ms: "5.2 ms",
        trace:
          "Replaced FP16 matrix multiplications with lightweight integer accumulate ops across text & 1.25MB X-ray heads.",
      },
      {
        tag: "CALIB.GATE",
        ms: "0.7 ms",
        trace:
          "Computed Expected Calibration Error gate (ECE 0.051) — routing high-certainty visits at 0.535 macro-F1.",
      },
      {
        tag: "EDGE.DECISION",
        ms: "0.4 ms",
        trace:
          "Emitted calibrated triage acuity & confidence interval completely offline in <8ms total budget.",
      },
    ],
  },
  {
    id: "hybrid-rag",
    tab: "04. Zero-Hallucination RAG",
    prompt:
      "Retrieve across PDF, audio & video corpora with guaranteed source-citation grounding.",
    verdict:
      "GROUNDING VERIFIED // 0.7 HNSW + 0.3 FTS Hybrid Fusion • 100% Citation Match",
    steps: [
      {
        tag: "ENCODER.FUSE",
        ms: "6.3 ms",
        trace:
          "Projected query via BGE-M3 (512d) alongside CLIP visual keyframes & Faster-Whisper transcripts.",
      },
      {
        tag: "PGVECTOR.HYBRID",
        ms: "7.9 ms",
        trace:
          "Fused pgvector HNSW cosine recall (w=0.7) with PostgreSQL ts_rank lexical precision (w=0.3).",
      },
      {
        tag: "RERANK.CROSS",
        ms: "9.4 ms",
        trace:
          "Cross-Encoder reranked top-K multimodal candidates & filtered duplicate semantic spans.",
      },
      {
        tag: "CITATION.GUARD",
        ms: "1.8 ms",
        trace:
          "Verified exact canonical clause/ayah source IDs before streaming grounded response.",
      },
    ],
  },
];

const pillarShortLabels: Record<string, string> = {
  models: "01 MODELS",
  engines: "02 ENGINES",
  harnesses: "03 HARNESSES",
  rag: "04 HYBRID RAG",
  infra: "05 SAAS INFRA",
};

const LLMArchitectureMatrix = ({ polarity }: LLMArchitectureMatrixProps) => {
  const [activePillarId, setActivePillarId] = useState<string>("all");
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState(
    harnessScenarios[0].steps.length
  );
  const isLight = polarity === "light";

  const currentScenario = harnessScenarios[scenarioIdx];

  useEffect(() => {
    setVisibleSteps(0);
    const total = harnessScenarios[scenarioIdx].steps.length;
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      setVisibleSteps(step);
      if (step >= total) clearInterval(timer);
    }, 180);
    return () => clearInterval(timer);
  }, [scenarioIdx]);

  const visiblePillars =
    activePillarId === "all"
      ? llmMasteryPillars
      : llmMasteryPillars.filter((p) => p.id === activePillarId);

  return (
    <section
      id="llm-stack"
      className={`relative py-20 sm:py-24 border-b transition-colors duration-500 ${
        isLight
          ? "border-[#121110]/12 text-[#121110]"
          : "border-[#F4F0E8]/10 text-[#F4F0E8]"
      }`}
    >
      <div className="container mx-auto relative z-10 space-y-10">
        {/* Header & Pillar Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-semibold mb-2">
              <span className={isLight ? "text-[#C2410C]" : "text-[#D9F938]"}>
                [03 // FULL-SPECTRUM LLM SYSTEMS MASTERY]
              </span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight">
              Models, Inference Engines &amp;{" "}
              <span className="font-serif italic font-normal text-4xl sm:text-6xl text-[#FF4D1C]">
                Agent Harnesses
              </span>
            </h2>
            <p
              className={`text-sm sm:text-base mt-3 leading-relaxed ${
                isLight ? "text-[#44403C]" : "text-[#B6AFA4]"
              }`}
            >
              End-to-end command of the modern LLM stack—from open-weights model
              internals and quantized GPU serving runtimes to custom MCP tool
              harnesses, sandboxed working environments, and multi-tenant SaaS
              infrastructure.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 font-mono text-xs">
            <button
              type="button"
              onClick={() => setActivePillarId("all")}
              className={`px-3.5 py-2 rounded-lg border font-bold transition-all ${
                activePillarId === "all"
                  ? "bg-[#FF4D1C] text-[#08080A] border-[#FF4D1C]"
                  : isLight
                    ? "bg-[#FAF7F2] border-[#121110]/15 text-[#121110]"
                    : "bg-[#14141A] border-[#F4F0E8]/12 text-[#B6AFA4] hover:text-[#F4F0E8]"
              }`}
            >
              ALL 5 PILLARS
            </button>
            {llmMasteryPillars.map((pillar) => {
              const active = activePillarId === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`px-3 py-2 rounded-lg border font-semibold transition-all ${
                    active
                      ? "bg-[#FF4D1C] text-[#08080A] border-[#FF4D1C]"
                      : isLight
                        ? "bg-[#FAF7F2] border-[#121110]/15 text-[#121110]"
                        : "bg-[#14141A] border-[#F4F0E8]/12 text-[#B6AFA4] hover:text-[#F4F0E8]"
                  }`}
                >
                  {pillarShortLabels[pillar.id] || pillar.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Agent Harness & Architecture Execution Simulator */}
        <div className="carbon-panel rounded-2xl overflow-hidden text-[#F4F0E8]">
          <div className="px-5 py-3.5 bg-[#15151C] border-b border-[#F4F0E8]/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono text-xs">
              <Terminal size={14} className="text-[#FF4D1C]" />
              <span className="font-bold">
                HARNESS.SIM // INTERACTIVE ARCHITECTURE EXECUTION TRACE
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
              {harnessScenarios.map((sc, idx) => {
                const active = idx === scenarioIdx;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setScenarioIdx(idx)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
                      active
                        ? "bg-[#D9F938] text-[#08080A]"
                        : "bg-[#20202A] text-[#B6AFA4] hover:text-[#F4F0E8]"
                    }`}
                  >
                    <Play size={10} />
                    <span>{sc.tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#F4F0E8]/10 font-mono text-xs">
              <div className="text-[#EAE4DA]">
                <span className="text-[#FF4D1C] font-bold mr-2">OBJECTIVE:</span>
                {currentScenario.prompt}
              </div>
              <span className="text-[#2EE6A6] text-[11px] shrink-0 font-bold">
                {currentScenario.verdict}
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
              {currentScenario.steps.map((s, idx) => {
                const shown = idx < visibleSteps;
                return (
                  <div
                    key={s.tag}
                    className={`p-3.5 rounded-xl border transition-all duration-300 ${
                      shown
                        ? "bg-[#09090D] border-[#F4F0E8]/12 opacity-100 translate-y-0"
                        : "bg-[#09090D]/40 border-[#F4F0E8]/5 opacity-25 translate-y-1"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] mb-1.5">
                      <span className="text-[#D9F938] font-bold">[{s.tag}]</span>
                      <span className="text-[#FF4D1C]">{s.ms}</span>
                    </div>
                    <p className="font-sans text-xs text-[#D6CEC2] leading-relaxed">
                      {s.trace}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Edge-Joined 5-Pillar Architectural Matrix */}
        <motion.div
          layout
          className={`grid gap-5 ${
            visiblePillars.length === 1
              ? "grid-cols-1"
              : "md:grid-cols-2 xl:grid-cols-3"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visiblePillars.map((pillar) => (
              <motion.article
                layout
                key={pillar.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28 }}
                className={`rounded-2xl border p-6 flex flex-col justify-between transition-colors ${
                  pillar.id === "harnesses" && visiblePillars.length > 1
                    ? "md:col-span-2 xl:col-span-1"
                    : ""
                } ${
                  isLight
                    ? "bg-[#FAF7F2]/95 border-[#121110]/15 shadow-sm"
                    : "carbon-panel hover:border-[#FF4D1C]/40"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-current/10">
                    <span
                      className="font-mono text-xs font-bold"
                      style={{
                        color: isLight ? "#C2410C" : pillar.accentHex,
                      }}
                    >
                      {pillar.code}
                    </span>
                    <span className="font-mono text-[10px] opacity-60">
                      {pillar.items.length} MODULES
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-extrabold text-xl">
                      {pillar.title}
                    </h3>
                    <p className="font-mono text-[11px] opacity-65 mt-0.5">
                      {pillar.subtitle}
                    </p>
                  </div>

                  <p
                    className={`text-xs leading-relaxed ${
                      isLight ? "text-[#44403C]" : "text-[#B6AFA4]"
                    }`}
                  >
                    {pillar.summary}
                  </p>

                  <div className="space-y-2.5 pt-1">
                    {pillar.items.map((item) => (
                      <div
                        key={item.name}
                        className={`p-3 rounded-xl border transition-colors ${
                          isLight
                            ? "bg-[#F2EDE4]/80 border-[#121110]/10"
                            : "bg-[#0B0B0F]/85 border-[#F4F0E8]/8 hover:border-[#F4F0E8]/20"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-semibold text-xs sm:text-sm">
                            {item.name}
                          </span>
                          <span
                            className={`font-mono text-[10px] px-2 py-0.5 rounded shrink-0 ${
                              isLight
                                ? "bg-[#121110] text-[#F4F0E8]"
                                : "bg-[#191922] text-[#D9F938]"
                            }`}
                          >
                            {item.tag}
                          </span>
                        </div>
                        <p className="text-[11px] opacity-75 leading-snug">
                          {item.spec}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* True CSS-Transform Infinite Kinetic Telemetry Ticker */}
        <div className="pt-8 border-t border-current/10 overflow-hidden relative">
          <div className="flex w-max animate-marquee font-mono text-xs sm:text-sm font-bold tracking-widest uppercase opacity-75">
            {[...kineticTickerItems, ...kineticTickerItems].map((label, idx) => (
              <span key={idx} className="mx-6 inline-flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D1C]" />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LLMArchitectureMatrix;
