import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Check,
  Copy,
  Cpu,
  Gauge,
  Layers,
  Terminal,
} from "lucide-react";
import {
  inferencePresets,
  pipelineBusStages,
  type PolarityMode,
  type PrecisionKey,
} from "@/data/portfolioData";

interface InferenceWorkbenchProps {
  polarity: PolarityMode;
}

const precisionKeys: PrecisionKey[] = ["BF16", "FP8", "INT4", "TERNARY"];

const InferenceWorkbench = ({ polarity }: InferenceWorkbenchProps) => {
  const [selectedStageIndex, setSelectedStageIndex] = useState(2);
  const [precision, setPrecision] = useState<PrecisionKey>("INT4");
  const [continuousBatching, setContinuousBatching] = useState(true);
  const [slowMo, setSlowMo] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const scopeCanvasRef = useRef<HTMLCanvasElement>(null);

  const isLight = polarity === "light";
  const preset = inferencePresets[precision];
  const activeStage = pipelineBusStages[selectedStageIndex];

  const effectiveTps = continuousBatching
    ? preset.throughputTps
    : Math.max(16, Math.round(preset.throughputTps * 0.38));
  const effectiveTtft = continuousBatching
    ? preset.ttftMs
    : Math.round(preset.ttftMs * 2.15);
  const effectiveDecodePct = continuousBatching
    ? preset.decodePct
    : Math.max(20, Math.round(preset.decodePct * 0.45));

  // Real-Time Mini Oscilloscope Waveform Canvas
  useEffect(() => {
    const canvas = scopeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let phase = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle Oscilloscope Graticule
      ctx.strokeStyle = "rgba(244, 240, 232, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      for (let gx = 40; gx < w; gx += 40) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
      }
      ctx.stroke();

      phase += slowMo ? 0.02 : 0.085;
      const freq = preset.waveFreq * (continuousBatching ? 1 : 0.55);
      const amp = preset.waveAmp * (continuousBatching ? 1 : 0.65);

      // Primary Throughput Harmonic Trace
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const norm = x / w;
        const envelope = Math.sin(norm * Math.PI);
        const y =
          h / 2 +
          Math.sin(norm * Math.PI * 2 * freq - phase) * amp * envelope +
          Math.cos(norm * Math.PI * 5 * freq + phase * 1.3) * (amp * 0.25);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = precision === "TERNARY" ? "#2EE6A6" : "#D9F938";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Secondary TTFT Spike Pulse Trace
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const norm = x / w;
        const y =
          h / 2 +
          Math.cos(norm * Math.PI * 1.5 * freq - phase * 0.7) * (amp * 0.45);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(255, 77, 28, 0.75)";
      ctx.lineWidth = 1.25;
      ctx.stroke();

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [precision, continuousBatching, slowMo, preset.waveAmp, preset.waveFreq]);

  const copyCommand = () => {
    navigator.clipboard.writeText(preset.cliCommand);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 1800);
  };

  return (
    <section
      id="workbench"
      className={`relative py-20 sm:py-24 border-b transition-colors duration-500 ${
        isLight
          ? "border-[#121110]/12 text-[#121110]"
          : "border-[#F4F0E8]/10 text-[#F4F0E8]"
      }`}
    >
      <div className="container mx-auto relative z-10 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-[#FF4D1C] font-semibold mb-2 flex items-center gap-2">
              <span>[02 // INTERACTIVE INFERENCE ENGINE WORKBENCH]</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight">
              Production Serving &amp;{" "}
              <span
                className={`font-serif italic font-normal text-4xl sm:text-6xl ${
                  isLight ? "text-[#C2410C]" : "text-[#D9F938]"
                }`}
              >
                Quantization Oscilloscope
              </span>
            </h2>
          </div>

          {/* Controls: Continuous Batching & Rauno Slow-Motion Step-Through */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={() => setContinuousBatching((v) => !v)}
              className={`px-3.5 py-2 rounded-lg border font-semibold transition-all ${
                continuousBatching
                  ? "bg-[#2EE6A6]/15 border-[#2EE6A6]/50 text-[#2EE6A6]"
                  : "bg-[#16161C] border-[#F4F0E8]/15 text-[#9E988E]"
              }`}
            >
              {continuousBatching
                ? "● Continuous Batching: ON"
                : "○ Static Naive Batching"}
            </button>

            <button
              type="button"
              onClick={() => setSlowMo((v) => !v)}
              className={`px-3.5 py-2 rounded-lg border font-semibold transition-all ${
                slowMo
                  ? "bg-[#D9F938] text-[#08080A] border-[#D9F938]"
                  : isLight
                    ? "bg-[#FAF7F2] border-[#121110]/20 text-[#121110]"
                    : "bg-[#16161C] border-[#F4F0E8]/15 text-[#F4F0E8]"
              }`}
            >
              {slowMo ? "⏱ 0.25x Step-Through" : "⏱ 1.0x Real-Time"}
            </button>
          </div>
        </div>

        {/* Linear-Style 4-Stage Orthogonal Schematic Pipeline Bus */}
        <div className="space-y-3">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {pipelineBusStages.map((stage, idx) => {
              const isSelected = idx === selectedStageIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStageIndex(idx)}
                  className={`text-left p-4 rounded-xl border transition-all relative group ${
                    isSelected
                      ? "bg-[#161414] border-[#FF4D1C] text-[#F4F0E8] shadow-[0_10px_30px_-10px_rgba(255,77,28,0.35)]"
                      : isLight
                        ? "bg-[#FAF7F2]/90 border-[#121110]/15 text-[#121110] hover:border-[#C2410C]"
                        : "bg-[#111116]/80 border-[#F4F0E8]/10 text-[#F4F0E8] hover:border-[#F4F0E8]/30"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] mb-1.5">
                    <span
                      className={
                        isSelected ? "text-[#FF4D1C] font-bold" : "opacity-60"
                      }
                    >
                      {stage.code}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] ${
                        isSelected
                          ? "bg-[#D9F938]/15 text-[#D9F938]"
                          : "bg-current/5 opacity-75"
                      }`}
                    >
                      {stage.latencyBudget}
                    </span>
                  </div>
                  <div className="font-display font-bold text-sm sm:text-base">
                    {stage.title}
                  </div>
                  <div className="font-mono text-[11px] opacity-65 mt-0.5">
                    {stage.subtitle}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Orthogonal Bus Inspector */}
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="rounded-xl border p-4 bg-[#101015]/90 border-[#F4F0E8]/12 text-[#F4F0E8] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="space-y-1 max-w-3xl">
              <div className="font-mono text-[11px] text-[#D9F938] font-bold">
                BUS INSPECTOR // {activeStage.code}: {activeStage.title}
              </div>
              <p className="text-xs sm:text-sm text-[#D6CEC2] leading-relaxed">
                {activeStage.detail}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 shrink-0 font-mono text-[11px]">
              {activeStage.protocols.map((proto) => (
                <span
                  key={proto}
                  className="px-2.5 py-1 rounded-md bg-[#191920] border border-[#F4F0E8]/10 text-[#2EE6A6]"
                >
                  {proto}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Anime.js #toolbox Remixed 3-Zone Inference Engine & Gantt Timeline */}
        <div className="carbon-panel rounded-2xl overflow-hidden text-[#F4F0E8]">
          {/* Top Workbench Chrome Bar */}
          <div className="px-5 py-3.5 bg-[#16161D]/95 border-b border-[#F4F0E8]/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 font-mono text-xs">
              <Activity size={15} className="text-[#FF4D1C]" />
              <span className="font-bold tracking-wide">
                QUARTZ-RUNTIME // vLLM &amp; TERNARY SCHEDULER
              </span>
              <span className="hidden sm:inline px-2 py-0.5 rounded bg-[#FF4D1C]/15 text-[#FF4D1C] text-[10px] font-bold">
                {preset.badge}
              </span>
            </div>

            {/* 4 Precision Switches */}
            <div
              role="tablist"
              aria-label="Model Quantization Modes"
              className="flex flex-wrap items-center gap-1.5 font-mono text-xs"
            >
              {precisionKeys.map((key) => {
                const active = key === precision;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPrecision(key)}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                      active
                        ? "bg-[#FF4D1C] text-[#08080A] shadow-[0_0_18px_rgba(255,77,28,0.45)]"
                        : "bg-[#202029] text-[#A8A29E] hover:text-[#F4F0E8]"
                    }`}
                  >
                    {inferencePresets[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Workbench Body */}
          <div className="p-5 sm:p-7 grid lg:grid-cols-12 gap-6 lg:items-stretch">
            {/* Left 8 Cols: Multi-Track Gantt Timeline + Runtime CLI Command */}
            <div className="lg:col-span-8 flex flex-col justify-between gap-5 min-w-0">
              {/* Millisecond Graduation Ruler */}
              <div className="flex justify-between font-mono text-[11px] text-[#9E988E] px-1">
                <span>0 ms</span>
                <span>40 ms</span>
                <span>80 ms</span>
                <span>120 ms</span>
                <span>160 ms</span>
                <span>200 ms</span>
              </div>

              {/* Gantt Tracks with Sweeping Playhead */}
              <div className="relative space-y-3.5 py-3.5 px-3 rounded-xl bg-[#09090C] border border-[#F4F0E8]/10 overflow-hidden">
                <div
                  aria-hidden="true"
                  className={`absolute top-0 bottom-0 w-[2px] bg-[#FF4D1C] shadow-[0_0_12px_#FF4D1C] z-10 pointer-events-none ${
                    slowMo ? "animate-playhead-slow" : "animate-playhead-fast"
                  }`}
                />

                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="w-36 sm:w-40 shrink-0 text-[#B6AFA4] text-[11px]">
                    01. PROMPT PREFILL
                  </span>
                  <div className="flex-1 h-5 rounded-md bg-[#15151C] p-0.5 overflow-hidden">
                    <div
                      className="h-full rounded transition-all duration-300 bg-gradient-to-r from-[#FF4D1C] to-[#F59E0B]"
                      style={{ width: `${preset.prefillPct}%` }}
                    />
                  </div>
                  <span className="w-12 text-right text-[11px] text-[#FF4D1C] font-bold">
                    {preset.prefillPct}%
                  </span>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="w-36 sm:w-40 shrink-0 text-[#B6AFA4] text-[11px]">
                    02. PAGED KV-CACHE
                  </span>
                  <div className="flex-1 h-5 rounded-md bg-[#15151C] p-0.5 overflow-hidden">
                    <div
                      className="h-full rounded transition-all duration-300 bg-[#D9F938]"
                      style={{ width: `${preset.kvPct}%` }}
                    />
                  </div>
                  <span className="w-12 text-right text-[11px] text-[#D9F938] font-bold">
                    {preset.kvPct}%
                  </span>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="w-36 sm:w-40 shrink-0 text-[#B6AFA4] text-[11px]">
                    03. DECODE STREAM
                  </span>
                  <div className="flex-1 h-5 rounded-md bg-[#15151C] p-0.5 overflow-hidden">
                    <div
                      className="h-full rounded transition-all duration-300 bg-[#2EE6A6]"
                      style={{ width: `${effectiveDecodePct}%` }}
                    />
                  </div>
                  <span className="w-12 text-right text-[11px] text-[#2EE6A6] font-bold">
                    {effectiveDecodePct}%
                  </span>
                </div>
              </div>

              {/* Runtime Serving CLI Command & Engineering Note */}
              <div className="rounded-xl bg-[#09090C] border border-[#F4F0E8]/10 p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <div className="flex items-center gap-2 text-[#D9F938] overflow-x-auto whitespace-nowrap">
                    <Terminal size={13} className="shrink-0 text-[#FF4D1C]" />
                    <code>{preset.cliCommand}</code>
                  </div>
                  <button
                    type="button"
                    onClick={copyCommand}
                    title="Copy serving command"
                    className="p-1.5 rounded bg-[#181820] hover:bg-[#242430] text-[#F4F0E8] shrink-0"
                  >
                    {copiedCli ? (
                      <Check size={13} className="text-[#2EE6A6]" />
                    ) : (
                      <Copy size={13} />
                    )}
                  </button>
                </div>
                <p className="text-xs text-[#A8A29E] leading-relaxed">
                  {preset.engineeringNote}
                </p>
              </div>
            </div>

            {/* Right 4 Cols: Live Canvas Waveform Oscilloscope + 4 Telemetry Gauges */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-3 min-w-0">
              <div className="rounded-xl bg-[#08080A] border border-[#F4F0E8]/10 p-3">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#9E988E] mb-1.5">
                  <span>TOKEN STREAM OSCILLOSCOPE</span>
                  <span className="text-[#2EE6A6]">60 HZ LIVE</span>
                </div>
                <canvas
                  ref={scopeCanvasRef}
                  width={320}
                  height={84}
                  className="w-full h-[84px] block rounded"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                <div className="p-3 rounded-xl bg-[#09090C] border border-[#F4F0E8]/10">
                  <div className="flex items-center gap-1.5 text-[10px] text-[#9E988E]">
                    <Layers size={12} className="text-[#F59E0B]" />
                    <span>VRAM BUDGET</span>
                  </div>
                  <div className="font-bold text-base text-[#F4F0E8] mt-1">
                    {preset.vram}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#09090C] border border-[#F4F0E8]/10">
                  <div className="flex items-center gap-1.5 text-[10px] text-[#9E988E]">
                    <Gauge size={12} className="text-[#FF4D1C]" />
                    <span>TTFT LATENCY</span>
                  </div>
                  <div className="font-bold text-base text-[#FF4D1C] mt-1">
                    {effectiveTtft} ms
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#09090C] border border-[#F4F0E8]/10">
                  <div className="flex items-center gap-1.5 text-[10px] text-[#9E988E]">
                    <Activity size={12} className="text-[#D9F938]" />
                    <span>THROUGHPUT</span>
                  </div>
                  <div className="font-bold text-base text-[#D9F938] mt-1">
                    {effectiveTps} tok/s
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#09090C] border border-[#F4F0E8]/10">
                  <div className="flex items-center gap-1.5 text-[10px] text-[#9E988E]">
                    <Cpu size={12} className="text-[#2EE6A6]" />
                    <span>KV BLOCKS</span>
                  </div>
                  <div className="font-bold text-xs text-[#2EE6A6] mt-1.5">
                    {preset.kvUtilization}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InferenceWorkbench;
