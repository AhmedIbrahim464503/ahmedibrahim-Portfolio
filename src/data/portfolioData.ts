export type PolarityMode = "hybrid" | "dark" | "light";

export type PrecisionKey = "BF16" | "FP8" | "INT4" | "TERNARY";

export interface InferencePreset {
  key: PrecisionKey;
  label: string;
  badge: string;
  vram: string;
  ttftMs: number;
  throughputTps: number;
  kvUtilization: string;
  prefillPct: number;
  kvPct: number;
  decodePct: number;
  waveFreq: number;
  waveAmp: number;
  cliCommand: string;
  engineeringNote: string;
}

export interface PipelineStage {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  latencyBudget: string;
  detail: string;
  protocols: string[];
}

export interface LLMPillarItem {
  name: string;
  spec: string;
  tag: string;
}

export interface LLMMasteryPillar {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  accentHex: string;
  summary: string;
  items: LLMPillarItem[];
}

export interface ArchitectureNode {
  step: string;
  name: string;
  tech: string;
  role: string;
}

export interface FlagshipSystem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  domain: string;
  accessType: "public" | "collab" | "commercial" | "private";
  accessBadge: string;
  repoUrl?: string;
  summary: string;
  bottleneck: string;
  solution: string;
  flowLine: string;
  metrics: { label: string; value: string }[];
  nodes: ArchitectureNode[];
  stack: string[];
}

export interface ArchiveProject {
  title: string;
  category: "RAG & Agents" | "MCP & Automation" | "Systems & ML";
  period: string;
  accessBadge: string;
  repoUrl?: string;
  summary: string;
  highlightMetric: string;
  stack: string[];
}

export interface CareerEntry {
  id: string;
  period: string;
  badge: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface HonorPlate {
  code: string;
  category: string;
  title: string;
  subtitle: string;
  accentHex: string;
}

export interface EngineeringOffering {
  code: string;
  title: string;
  badge: string;
  summary: string;
  deliverables: string[];
  inquirySubject: string;
}

export const profileData = {
  name: "Ahmed Ibrahim",
  firstName: "Ahmed",
  lastName: "IBRAHIM",
  roleTitle: "Junior AI Engineer",
  roleSpecialization: "LLMOps • Open-Weights Inference • Agent Harnesses • Multimodal RAG",
  company: "DataQuartz",
  employmentStatus: "Junior AI Engineer @ DataQuartz",
  university: "National University of Sciences & Technology (NUST), SEECS",
  degree: "Bachelor of Science in Computer Science (2023 – 2027)",
  location: "NUST SEECS, Islamabad, Pakistan",
  coordinates: "33.6425° N, 72.9901° E",
  timezone: "Asia/Karachi",
  email: "ahmed.1036ibrahim491@gmail.com",
  primaryPhone: "+92 342 9384291",
  secondaryPhone: "+92 315 1983625",
  githubUrl: "https://github.com/AhmedIbrahim464503",
  githubHandle: "github.com/AhmedIbrahim464503",
  linkedinUrl: "https://linkedin.com/in/ahmed-ibrahim-1165122a3",
  linkedinHandle: "linkedin.com/in/ahmed-ibrahim-1165122a3",
  web3FormsKey: "7a8fc785-05cb-4f44-ac23-be8c739a5d25",
};

export function getResumeUrl(download = false): string {
  const driveId = import.meta.env.VITE_GDRIVE_RESUME_ID as string | undefined;
  if (driveId && driveId.trim().length > 0) {
    return download ? "/api/resume?download=1" : "/api/resume";
  }
  return "/Ahmed_Ibrahim_Resume.pdf";
}

export const pipelineBusStages: PipelineStage[] = [
  {
    id: "harness",
    code: "STAGE 01",
    title: "Agent Harness & MCP Sandbox",
    subtitle: "Execution Loop & Tool Isolation",
    latencyBudget: "4.2 ms",
    detail:
      "Stateful execution harnesses orchestrating tool dispatch, Model Context Protocol (MCP) servers, OpenClaw event loops, sandboxed code/browser actions, and LangGraph checkpoint recovery.",
    protocols: ["MCP JSON-RPC", "LangGraph State", "OpenClaw", "Pydantic v2 Contracts"],
  },
  {
    id: "retrieval",
    code: "STAGE 02",
    title: "Hybrid Multimodal Index",
    subtitle: "BGE-M3 + CLIP + pgvector HNSW",
    latencyBudget: "11.8 ms",
    detail:
      "Weighted linear score fusion uniting dense pgvector HNSW embeddings (BGE-M3, CLIP, Faster-Whisper) with PostgreSQL ts_rank lexical search and Cross-Encoder neural reranking.",
    protocols: ["pgvector HNSW", "BGE-M3 512d", "Cross-Encoder", "Redis Cache"],
  },
  {
    id: "serving",
    code: "STAGE 03",
    title: "vLLM & GPUStack Engine",
    subtitle: "PagedAttention & Dynamic Batching",
    latencyBudget: "19.0 ms TTFT",
    detail:
      "High-throughput foundation model serving across heterogeneous GPU clusters with Continuous Batching, PagedAttention KV-blocks, prefix caching, and FP8 / AWQ / 1.58-bit quantization.",
    protocols: ["vLLM Engine", "GPUStack", "PagedAttention", "Speculative Decode"],
  },
  {
    id: "guardrails",
    code: "STAGE 04",
    title: "Citation & Metering SLA",
    subtitle: "Zero-Hallucination & Billing",
    latencyBudget: "2.6 ms",
    detail:
      "Source-grounded citation verification, multi-tenant API key rate limiting, real-time token metering & SaaS billing, and Prometheus/Grafana SLA telemetry.",
    protocols: ["Citation Verifier", "Token Metering", "OAuth2 RBAC", "Prometheus/Grafana"],
  },
];

export const inferencePresets: Record<PrecisionKey, InferencePreset> = {
  BF16: {
    key: "BF16",
    label: "BF16 / FP16",
    badge: "Full Precision Baseline",
    vram: "24.0 GB",
    ttftMs: 138,
    throughputTps: 42,
    kvUtilization: "91% Saturated",
    prefillPct: 58,
    kvPct: 52,
    decodePct: 34,
    waveFreq: 1.4,
    waveAmp: 12,
    cliCommand:
      "vllm serve Qwen/Qwen2.5-14B-Instruct --dtype bfloat16 --gpu-memory-utilization 0.92 --enable-prefix-caching",
    engineeringNote:
      "Maximum numerical fidelity for reward modeling and reference eval harnesses; memory-bandwidth bound during concurrent multi-tenant decode.",
  },
  FP8: {
    key: "FP8",
    label: "FP8 W8A8 + KV",
    badge: "Production SaaS Sweet Spot",
    vram: "12.4 GB",
    ttftMs: 46,
    throughputTps: 118,
    kvUtilization: "64% Paged",
    prefillPct: 34,
    kvPct: 29,
    decodePct: 68,
    waveFreq: 2.3,
    waveAmp: 18,
    cliCommand:
      "vllm serve Qwen/Qwen2.5-14B-Instruct-FP8 --kv-cache-dtype fp8 --max-num-seqs 256 --enable-chunked-prefill",
    engineeringNote:
      "Halves weight and KV-cache footprint with near-zero perplexity drift while doubling concurrent tenant batch slots on DataQuartz GPU clusters.",
  },
  INT4: {
    key: "INT4",
    label: "AWQ / GPTQ 4-BIT",
    badge: "High-Density Multi-Tenant",
    vram: "6.2 GB",
    ttftMs: 19,
    throughputTps: 174,
    kvUtilization: "38% Paged",
    prefillPct: 19,
    kvPct: 17,
    decodePct: 86,
    waveFreq: 3.4,
    waveAmp: 22,
    cliCommand:
      "vllm serve Qwen/Qwen2.5-14B-Instruct-AWQ --quantization awq_marlin --speculative-model [ngram] --num-speculative-tokens 4",
    engineeringNote:
      "Activation-aware Marlin 4-bit kernels paired with ngram speculative decoding deliver sub-20ms TTFT and high token throughput per dollar.",
  },
  TERNARY: {
    key: "TERNARY",
    label: "1.58-BIT TERNARY",
    badge: "Edge AI Research ({-1, 0, +1})",
    vram: "1.8 GB",
    ttftMs: 9,
    throughputTps: 248,
    kvUtilization: "14% Ultra-Compact",
    prefillPct: 11,
    kvPct: 10,
    decodePct: 96,
    waveFreq: 4.6,
    waveAmp: 25,
    cliCommand:
      "python -m ternary_engine.serve --weights clinical_ternary_158b.bin --quant {-1,0,+1} --device edge-cpu-arm64",
    engineeringNote:
      "Replaces floating-point matrix multiplications with integer addition/subtraction via {-1, 0, +1} ternary distillation—proven in our Rural Healthcare Edge FYP.",
  },
};

export const llmMasteryPillars: LLMMasteryPillar[] = [
  {
    id: "models",
    code: "01 // MODEL ARCHITECTURES",
    title: "Open-Weights & Frontier LLMs",
    subtitle: "Dense, MoE, Reasoning, Multimodal & 1.58-Bit Ternary",
    accentHex: "#FF4D1C",
    summary:
      "Deep architectural and operational command across open-source foundation weights, Mixture-of-Experts (MoE) routers, multimodal vision/audio encoders, ternary distillation, and frontier reasoning APIs.",
    items: [
      { name: "Llama 3.x / Qwen 2.5 & 3", spec: "Open-weights serving, tool-calling & structured JSON decoding", tag: "Open-Weights" },
      { name: "DeepSeek-V3 / R1 & Mistral", spec: "MoE routing, Multi-Head Latent Attention (MLA) & reasoning traces", tag: "MoE / Reasoning" },
      { name: "1.58-Bit Ternary Distillation", spec: "Teacher-to-ternary {-1,0,+1} distillation from Bio_ClinicalBERT & vision backbones", tag: "Edge Research" },
      { name: "CLIP, Faster-Whisper & LayoutLMv3", spec: "Cross-modal vision, speech-to-text & spatial document transformers", tag: "Multimodal" },
      { name: "BGE-M3 & Cross-Encoders", spec: "Dense + sparse multi-lingual embeddings & neural pair reranking", tag: "Representation" },
      { name: "Claude, Gemini 2.5 & OpenAI", spec: "Anthropic-certified prompting, hybrid cloud fallback & eval judges", tag: "Frontier APIs" },
    ],
  },
  {
    id: "engines",
    code: "02 // INFERENCE RUNTIMES",
    title: "Inference Engines & GPU Serving",
    subtitle: "Low-Latency Scheduling, KV-Cache & Quantization Kernels",
    accentHex: "#D9F938",
    summary:
      "Production deployment and kernel-level tuning of LLM serving engines across heterogeneous on-premise Linux GPU clusters with multi-tenant isolation.",
    items: [
      { name: "vLLM & GPUStack", spec: "Commercial multi-tenant LLM SaaS serving, cluster orchestration & dynamic loading", tag: "Production Core" },
      { name: "SGLang & TensorRT-LLM", spec: "RadixAttention prefix trees, constrained structured decoding & graph optimization", tag: "High-Throughput" },
      { name: "llama.cpp, GGUF & Ollama", spec: "CPU/Edge quantized execution, custom quantization profiles & local dev sandboxes", tag: "Edge / Local" },
      { name: "PagedAttention & Continuous Batching", spec: "Chunked prefill, zero-fragmentation KV-block paging & dynamic request joining", tag: "Memory Systems" },
      { name: "FP8, AWQ, GPTQ & Speculative Decode", spec: "Weight/KV quantization, Marlin kernels, draft-verify acceleration & Multi-LoRA", tag: "Optimization" },
      { name: "GPU Scheduling & Autoscaling", spec: "VRAM budgeting, model lifecycle orchestration, health probes & failover routing", tag: "Cluster Ops" },
    ],
  },
  {
    id: "harnesses",
    code: "03 // HARNESSES & ENVIRONMENTS",
    title: "Agent Harnesses, MCP & Runtimes",
    subtitle: "Execution Loops, Sandboxes & Stateful Multi-Agent Graphs",
    accentHex: "#2EE6A6",
    summary:
      "Engineering reliable working environments around LLMs—tool-execution harnesses, custom Model Context Protocol servers, durable state machines, and human-in-the-loop governance.",
    items: [
      { name: "Agent Harnesses & CLI/IDE Runtimes", spec: "Context compaction, iterative tool-verify loops, Claude Code & autonomous coding workflows", tag: "Harnesses" },
      { name: "Model Context Protocol (MCP)", spec: "Custom Python MCP servers exposing live REST APIs, filesystems & self-healing tools", tag: "Protocol" },
      { name: "OpenClaw Agent Framework", spec: "Event-driven autonomous agents with SOUL/HEARTBEAT memory & scheduled dispatches", tag: "Autonomous" },
      { name: "LangGraph State Machines", spec: "Durable checkpoints, rollback recovery, conditional branch routing & shared state", tag: "Orchestration" },
      { name: "Sandboxed Working Environments", spec: "Isolated code/browser execution, deterministic Pydantic contracts & RBAC boundaries", tag: "Environments" },
      { name: "Human-in-the-Loop (HITL) Gates", spec: "Auditable Finance/Legal/Ops approval gates with confidence scoring & override logs", tag: "Governance" },
    ],
  },
  {
    id: "rag",
    code: "04 // RETRIEVAL & EVALS",
    title: "Advanced RAG & Eval Harnesses",
    subtitle: "Hybrid Vector + Lexical Fusion & Calibration Metrics",
    accentHex: "#F59E0B",
    summary:
      "Moving far beyond naive chunk-and-embed pipelines with hybrid HNSW + FTS score fusion, O(1) LSH hashing, citation verification, and rigorous statistical evaluation.",
    items: [
      { name: "pgvector HNSW + Postgres FTS", spec: "Weighted linear fusion (cosine similarity + ts_rank) with deduplication & score normalization", tag: "Hybrid Search" },
      { name: "MinHash + LSH + SimHash", spec: "Sub-linear O(1) locality-sensitive hashing benchmarked against exact O(N) TF-IDF", tag: "Big Data IR" },
      { name: "Pinecone & FAISS", spec: "Managed & in-memory high-dimensional vector indexing with metadata pre-filtering", tag: "Vector Stores" },
      { name: "Zero-Hallucination Guardrails", spec: "Exact source/ayah/clause citation verification & abstention on low-confidence retrieval", tag: "Safety" },
      { name: "Search & Calibration Eval Harnesses", spec: "Precision@K, Recall@K, Macro-F1, AUROC & Expected Calibration Error (ECE) suites", tag: "Evaluation" },
      { name: "Async Multimodal Ingestion", spec: "Celery + Redis workers with exponential backoff for PDF, DOCX, audio & video", tag: "Pipelines" },
    ],
  },
  {
    id: "infra",
    code: "05 // DISTRIBUTED INFRA",
    title: "AI SaaS Backend & Observability",
    subtitle: "Multi-Tenant Billing, High-Concurrency & Telemetry",
    accentHex: "#38BDF8",
    summary:
      "Full-stack distributed systems engineering turning inference clusters and agent workflows into metered, observable, fault-tolerant commercial software.",
    items: [
      { name: "FastAPI & Async Python", spec: "High-concurrency async streaming endpoints, SSE token streams & SlowAPI rate limits", tag: "Backend Core" },
      { name: "Multi-Tenant Auth & SaaS Billing", spec: "HMAC/JWT OAuth2, API key lifecycle, real-time token usage metering & billing ledgers", tag: "Commercial SaaS" },
      { name: "Nginx & Redis Pub/Sub Clusters", spec: "Upstream WebSocket load balancing & sub-15ms cross-node event fanout", tag: "Distributed" },
      { name: "Prometheus & Grafana", spec: "Real-time GPU, latency percentile, search recall & queue depth observability dashboards", tag: "Observability" },
      { name: "Next.js 15, React 18 & TypeScript", spec: "Interactive React Flow agent maps, 3D visualizers & responsive control planes", tag: "Control Planes" },
      { name: "Docker & Linux System Internals", spec: "Containerized microservices, inode/filesystem tooling & on-prem GPU cluster ops", tag: "Systems" },
    ],
  },
];

export const kineticTickerItems: string[] = [
  "vLLM",
  "GPUStack",
  "PagedAttention",
  "Continuous Batching",
  "Agent Harnesses",
  "Model Context Protocol (MCP)",
  "1.58-Bit Ternary LLMs",
  "Open-Weights Serving",
  "LangGraph State Machines",
  "pgvector HNSW",
  "BGE-M3 & Cross-Encoders",
  "Speculative Decoding",
  "FP8 / AWQ / GPTQ",
  "OpenClaw Runtime",
  "CLIP & Faster-Whisper",
  "Prometheus & Grafana",
  "Redis Pub/Sub",
  "FastAPI & Docker",
];

export const flagshipSystems: FlagshipSystem[] = [
  {
    id: "quartz-ai",
    index: "01",
    title: "QUARTZ AI",
    subtitle: "Enterprise LLM Inference & Compute SaaS",
    period: "2026 – Present",
    domain: "LLMOps & Commercial AI Infrastructure",
    accessType: "commercial",
    accessBadge: "COMMERCIAL PLATFORM @ DATAQUARTZ",
    summary:
      "Production multi-tenant LLM Inference & Compute SaaS delivering secure, low-latency OpenAI-compatible API access to open-source foundation models across heterogeneous on-premise GPU clusters.",
    bottleneck:
      "Raw foundation model deployments suffer from severe GPU VRAM fragmentation, head-of-line blocking under concurrent tenants, and lack commercial API key isolation, metering, and billing.",
    solution:
      "Architected an end-to-end LLMOps control plane and serving layer atop vLLM and GPUStack with Continuous Batching, PagedAttention, model quantization, dynamic model loading, multi-tenant authentication, real-time token metering, billing, and cluster observability.",
    flowLine: "Tenant API Key → FastAPI Gateway & Metering → GPUStack Scheduler → vLLM PagedAttention Cluster",
    metrics: [
      { label: "Serving Core", value: "vLLM + GPUStack" },
      { label: "Optimization", value: "PagedAttention + Quant" },
      { label: "SaaS Layer", value: "Multi-Tenant Billing" },
    ],
    nodes: [
      {
        step: "01",
        name: "Multi-Tenant Gateway",
        tech: "FastAPI • OAuth2 / API Keys",
        role: "Authenticates tenant requests, enforces per-key quotas, and streams SSE token responses.",
      },
      {
        step: "02",
        name: "Cluster Orchestrator",
        tech: "GPUStack • Docker • Linux",
        role: "Schedules model replicas dynamically across heterogeneous on-premise GPUs with health probes.",
      },
      {
        step: "03",
        name: "Inference Engine",
        tech: "vLLM • Continuous Batching",
        role: "Executes PagedAttention KV-cache management, quantized kernels, and dynamic model loading.",
      },
      {
        step: "04",
        name: "Metering & Observability",
        tech: "PostgreSQL • Redis • Telemetry",
        role: "Tracks prompt/completion token consumption in real time for billing ledgers and SLA monitoring.",
      },
    ],
    stack: ["Python", "FastAPI", "vLLM", "GPUStack", "PagedAttention", "Quantization", "PostgreSQL", "Redis", "Docker", "Linux"],
  },
  {
    id: "ternary-diagnostic",
    index: "02",
    title: "TERNARY-DIAGNOSTIC",
    subtitle: "1.58-Bit Multimodal Edge Intelligence for Rural Healthcare",
    period: "2026 – Present (202+ Commits)",
    domain: "1.58-Bit Ternary Quantization & Edge AI Research",
    accessType: "collab",
    accessBadge: "NUST SEECS FYP • PUBLIC REPO",
    repoUrl: "https://github.com/furqanahmadbasra/fyp_edge_ai",
    summary:
      "Ultra-compact 1.58-bit ternary ({-1, 0, +1}) multimodal clinical decision support engine uniting clinical triage text, chest radiographs, and respiratory audio for offline rural clinics.",
    bottleneck:
      "Full-precision clinical transformers and vision backbones require gigabytes of VRAM and cloud connectivity, making AI triage impossible on low-power rural edge hardware.",
    solution:
      "Distilled Bio_ClinicalBERT into a 1.58-bit ternary clinical triage student alongside a shared ternary inference engine and 1.25 MB packed multimodal branches, calibrated with Expected Calibration Error (ECE 0.051) and selective abstention.",
    flowLine: "Clinical Notes / X-Ray / Audio → Bio_ClinicalBERT Distillation → 1.58-Bit {-1,0,+1} Student → Shared Edge Runtime",
    metrics: [
      { label: "Clinical AUROC", value: "0.761 (ECE 0.051)" },
      { label: "Confident Triage", value: "63.9% Acc / 0.535 F1" },
      { label: "Packed Weights", value: "1.58-Bit (1.25 MB)" },
    ],
    nodes: [
      {
        step: "01",
        name: "NHAMCS Clinical Cohort",
        tech: "Clinical Triage Pipeline",
        role: "Curated emergency visit features and clinical narratives for multi-acuity triage modeling.",
      },
      {
        step: "02",
        name: "Teacher-Student Distillation",
        tech: "Bio_ClinicalBERT → 1.58-Bit",
        role: "Distills full-precision teacher representations into {-1, 0, +1} ternary weights with minimal F1 drop (0.458 → 0.447).",
      },
      {
        step: "03",
        name: "Confidence & Calibration Gate",
        tech: "ECE 0.051 • Selective Triage",
        role: "Calibrates predictive uncertainty so high-confidence visits achieve 0.535 macro-F1 while escalating uncertain cases.",
      },
      {
        step: "04",
        name: "Shared Multimodal Edge Engine",
        tech: "Text + X-Ray + Audio Fusion",
        role: "Unifies clinical text triage with 1.25 MB ternary radiograph (0.482 F1) and respiratory audio (0.678 F1) branches.",
      },
    ],
    stack: ["1.58-Bit Ternary AI", "PyTorch", "Bio_ClinicalBERT", "Knowledge Distillation", "Edge Inference", "Multimodal Fusion", "Python"],
  },
  {
    id: "omniseek",
    index: "03",
    title: "OMNISEEK",
    subtitle: "Multimodal Hybrid RAG & Semantic Search Platform",
    period: "June 2026",
    domain: "Multimodal Retrieval & Observability",
    accessType: "public",
    accessBadge: "PUBLIC GITHUB REPO",
    repoUrl: "https://github.com/AhmedIbrahim464503/OMNISEEK",
    summary:
      "Production-instrumented multimodal search engine enabling unified semantic and lexical retrieval across documents, PDFs, audio recordings, images, and video streams.",
    bottleneck:
      "Single-modality vector search misses exact keyword terminology and fails across audio/video assets, while synchronous ingestion stalls API throughput under heavy uploads.",
    solution:
      "Engineered an async Celery + Redis ingestion pipeline feeding BGE-M3 (512d), Faster-Whisper, and CLIP encoders into PostgreSQL pgvector (HNSW) + Full-Text Search (ts_rank), fused via weighted linear scoring (w=0.7) and Cross-Encoder neural reranking with Prometheus/Grafana telemetry.",
    flowLine: "PDF/Audio/Video → Celery+Redis → BGE-M3 + CLIP + Whisper → pgvector HNSW + FTS → Cross-Encoder Rerank",
    metrics: [
      { label: "Search Modes", value: "Vector • Hybrid • Rerank" },
      { label: "Score Fusion", value: "0.7 Dense + 0.3 FTS" },
      { label: "Observability", value: "Prometheus + Grafana" },
    ],
    nodes: [
      {
        step: "01",
        name: "Async Media Ingestion",
        tech: "Celery • Redis • Security Guards",
        role: "Validates MIME/path-traversal up to 50MB and processes uploads asynchronously with exponential backoff.",
      },
      {
        step: "02",
        name: "Multimodal Encoders",
        tech: "BGE-M3 • Whisper • CLIP",
        role: "Projects text/PDFs, transcribed speech, and video keyframes into normalized vector representations.",
      },
      {
        step: "03",
        name: "Hybrid HNSW + Lexical Core",
        tech: "PostgreSQL • pgvector • ts_rank",
        role: "Combines sub-linear HNSW cosine distance with PostgreSQL full-text ranking and duplicate filtering.",
      },
      {
        step: "04",
        name: "Neural Rerank & Benchmark Lab",
        tech: "Cross-Encoder • Grafana",
        role: "Reranks top candidates for maximum Precision@K/Recall@K and streams search latency metrics to Grafana.",
      },
    ],
    stack: ["Python", "FastAPI", "BGE-M3", "CLIP", "Faster-Whisper", "pgvector HNSW", "PostgreSQL FTS", "Cross-Encoder", "Celery", "Redis", "Prometheus", "Grafana"],
  },
  {
    id: "sps-rfp-automation",
    index: "04",
    title: "SPS RFP CAPTURE MANAGER",
    subtitle: "Stateful 4-Agent LangGraph & HITL Proposal Engine",
    period: "May – July 2026",
    domain: "Stateful Multi-Agent Systems & Governance",
    accessType: "public",
    accessBadge: "PUBLIC GITHUB REPO",
    repoUrl: "https://github.com/AhmedIbrahim464503/Auto-Generate-RFP-Proposal-Responses-using-Agentic-and-Generative-AI",
    summary:
      "17-phase enterprise Request-for-Proposal automation platform orchestrating four specialized LangGraph agents with durable checkpoints, Human-in-the-Loop department review gates, and React Flow visualizers.",
    bottleneck:
      "Enterprise RFP responses require weeks of cross-department legal, financial, and technical compliance checks where brittle one-shot LLM prompts hallucinate commitments and lose state.",
    solution:
      "Built a deterministic LangGraph state machine (Parser, Retrieval, Writer, and Compliance agents) bound by strict Pydantic AgentOutput contracts, rollback checkpoints, Finance/Legal HITL approval gates ($5M liability / NET30 rules), and automated DOCX/Markdown compilation.",
    flowLine: "RFP PDF/DOCX → 4-Agent LangGraph Checkpoints → Finance/Legal HITL Gates → Compliance Matrix & DOCX",
    metrics: [
      { label: "Agent Topology", value: "4 Stateful Agents" },
      { label: "Engineering Depth", value: "17 Completed Phases" },
      { label: "Governance", value: "HITL Audit Gates" },
    ],
    nodes: [
      {
        step: "01",
        name: "Parser & Schema Agent",
        tech: "PyMuPDF • Gemini 2.5 • Pydantic",
        role: "Extracts tables, mandatory clauses, and SectionStructure schemas from complex RFP documents.",
      },
      {
        step: "02",
        name: "Evidence Retrieval Agent",
        tech: "pgvector • FAISS • Knowledge Graph",
        role: "Retrieves prior corporate capabilities and compliance evidence with confidence scoring (0–1).",
      },
      {
        step: "03",
        name: "HITL Department Review Gates",
        tech: "LangGraph Checkpoints • RBAC",
        role: "Enforces human GO/NO-GO gates across Financial, Legal, and Technical feasibility with rollback history.",
      },
      {
        step: "04",
        name: "Writer, Compliance & Compiler",
        tech: "React Flow • Zustand • DOCX",
        role: "Validates mandatory clauses and compiles polished DOCX/Markdown proposals with live workflow maps.",
      },
    ],
    stack: ["LangGraph", "LangChain", "FastAPI", "React", "TypeScript", "React Flow", "Gemini 2.5 Flash", "Pydantic", "pgvector", "FAISS", "Celery", "Redis"],
  },
  {
    id: "rahbar-e-deen",
    index: "05",
    title: "RAHBAR-E-DEEN (رہبرِ دین)",
    subtitle: "Zero-Hallucination Multi-Sectarian Islamic RAG Platform",
    period: "July 2026 – Present",
    domain: "Citation-Grounded Enterprise RAG",
    accessType: "private",
    accessBadge: "PRIVATE REPO • WALKTHROUGH AVAILABLE",
    summary:
      "Citation-strict Retrieval-Augmented Generation platform delivering verified, multi-sectarian scholarly answers grounded exclusively in the Quran, Hadith, and classical Tafseer.",
    bottleneck:
      "General-purpose LLMs frequently fabricate or conflate sensitive religious citations and verse numbers when queried without strict retrieval constraints.",
    solution:
      "Designed a multi-stage semantic retrieval and reranking pipeline over Pinecone vector indexes with deterministic ayah/hadith citation verification guardrails across Llama 3.1 and Gemini reasoning layers.",
    flowLine: "User Inquiry → Pinecone Semantic Index → Multi-Stage Reranker → Citation Guardrail → Verified Answer",
    metrics: [
      { label: "Hallucination Guard", value: "100% Citation-Bound" },
      { label: "Reasoning Layer", value: "Llama 3.1 + Gemini" },
      { label: "Vector Engine", value: "Pinecone + Rerank" },
    ],
    nodes: [
      {
        step: "01",
        name: "Canonical Corpus Ingestion",
        tech: "Metadata-Aware Chunking",
        role: "Indexes authenticated Quranic verses, Hadith chains, and scholarly Tafseer with strict structural IDs.",
      },
      {
        step: "02",
        name: "Semantic Vector Retrieval",
        tech: "Pinecone • Dense Embeddings",
        role: "Retrieves multi-perspective scholarly passages across classical schools of thought.",
      },
      {
        step: "03",
        name: "Cross-Stage Reranking",
        tech: "LangChain • Semantic Filter",
        role: "Eliminates tangential chunks and prioritizes primary canonical evidence before prompt synthesis.",
      },
      {
        step: "04",
        name: "Zero-Hallucination Verifier",
        tech: "Llama 3.1 • Gemini • Next.js",
        role: "Verifies exact ayah/source references prior to rendering citations in the full-stack Next.js interface.",
      },
    ],
    stack: ["LangChain", "Pinecone", "Llama 3.1", "Gemini", "FastAPI", "Next.js", "Semantic Reranking"],
  },
  {
    id: "realtime-messaging",
    index: "06",
    title: "100K REAL-TIME MESSAGING",
    subtitle: "Horizontally Scalable Distributed WebSocket Infrastructure",
    period: "Dec 2025 – Mar 2026",
    domain: "High-Concurrency Distributed Systems",
    accessType: "collab",
    accessBadge: "VERIFIED COLLABORATIVE REPO",
    repoUrl: "https://github.com/zainamjad2511/scalable-messaging-app",
    summary:
      "Fault-tolerant, horizontally scalable real-time messaging cluster engineered to eliminate single-node WebSocket bottlenecks under heavy concurrent connection loads.",
    bottleneck:
      "Single-server WebSocket architectures hit memory limits and isolate connected clients whenever traffic scales across multiple backend processes.",
    solution:
      "Deployed containerized Node.js WebSocket clusters behind an Nginx upstream reverse-proxy load balancer, synchronized globally via Redis Pub/Sub cross-instance fanout and Supabase PostgreSQL persistence.",
    flowLine: "Persistent WebSockets → Nginx Upstream Proxy → Multi-Node Workers ↔ Redis Pub/Sub Fanout → Supabase",
    metrics: [
      { label: "Message Latency", value: "< 15 ms Fanout" },
      { label: "Topology", value: "Horizontal Multi-Node" },
      { label: "State Broker", value: "Redis Pub/Sub" },
    ],
    nodes: [
      {
        step: "01",
        name: "Traffic Distribution",
        tech: "Nginx Reverse Proxy",
        role: "Balances persistent WebSocket upgrade handshakes across healthy upstream backend containers.",
      },
      {
        step: "02",
        name: "Stateless Worker Pool",
        tech: "Node.js • WebSockets • Docker",
        role: "Maintains concurrent client sockets with heartbeat health checks and automatic reconnection.",
      },
      {
        step: "03",
        name: "Cross-Instance Message Bus",
        tech: "Redis Pub/Sub",
        role: "Broadcasts events in sub-15ms across isolated Node instances so users on different nodes chat seamlessly.",
      },
      {
        step: "04",
        name: "Auth & Durable History",
        tech: "Supabase • PostgreSQL • Next.js",
        role: "Persists user identities, conversation threads, and ordered message history.",
      },
    ],
    stack: ["Node.js", "Nginx", "Redis Pub/Sub", "WebSockets", "Supabase", "PostgreSQL", "Next.js", "Docker"],
  },
];

export const archiveProjects: ArchiveProject[] = [
  {
    title: "Intelligent Document Processing (IDP)",
    category: "RAG & Agents",
    period: "Feb – May 2026",
    accessBadge: "COLLAB GITHUB REPO",
    repoUrl: "https://github.com/Abd-Rafay/idp-system",
    summary:
      "Privacy-first edge document scanner running browser-side YOLOv8 + OpenCV.js auto-cropping paired with fine-tuned LayoutLMv3 transformer field extraction.",
    highlightMetric: "99.4% Spatial Fidelity",
    stack: ["LayoutLMv3", "YOLOv8", "OpenCV.js", "FastAPI", "Next.js", "PyTorch"],
  },
  {
    title: "Scalable Academic Policy QA System",
    category: "RAG & Agents",
    period: "April 2026",
    accessBadge: "PINNED GITHUB REPO",
    repoUrl: "https://github.com/AhmedIbrahim464503/Scalable-Academic-Policy-QA-System",
    summary:
      "Big Data university handbook QA engine benchmarking exact O(N) TF-IDF against O(1) Hybrid LSH (MinHash + SimHash) with PageRank chunk authority and Rich CLI.",
    highlightMetric: "O(1) MinHash + LSH",
    stack: ["Python", "MinHash / LSH", "SimHash", "PyMuPDF", "RAG", "Rich TUI"],
  },
  {
    title: "SmartSubmit — Claude MCP Agent",
    category: "MCP & Automation",
    period: "Feb 2026",
    accessBadge: "PUBLIC GITHUB REPO",
    repoUrl: "https://github.com/AhmedIbrahim464503/SmartSubmit",
    summary:
      "Custom Python Model Context Protocol (MCP) server for Claude Desktop automating NUST Moodle LMS deadline tracking, fuzzy local file search, and assignment submission.",
    highlightMetric: "Claude Desktop MCP",
    stack: ["Model Context Protocol", "Python 3.10+", "Claude Desktop", "Moodle REST API"],
  },
  {
    title: "InfoBot — OpenClaw News Editor",
    category: "MCP & Automation",
    period: "Feb 2026",
    accessBadge: "PUBLIC GITHUB REPO",
    repoUrl: "https://github.com/AhmedIbrahim464503/InfoBot",
    summary:
      "Autonomous news monitoring agent built on the OpenClaw runtime with SOUL/HEARTBEAT memory, Gemini reasoning, and automated 08:00 PKT Telegram briefings.",
    highlightMetric: "24/7 OpenClaw Runtime",
    stack: ["OpenClaw", "Gemini API", "Python", "Telegram Bot API", "Docker"],
  },
  {
    title: "AdmitFlow — Admission RAG Assistant",
    category: "RAG & Agents",
    period: "April 2026",
    accessBadge: "PRIVATE REPO",
    summary:
      "University admission guidance platform combining semantic-reranked LangChain RAG with automated web-scraping pipelines synchronizing eligibility & schedules.",
    highlightMetric: "Auto-Synced Policy RAG",
    stack: ["LangChain", "Semantic Reranking", "FastAPI", "React", "MongoDB"],
  },
  {
    title: "TeacherSync — OR-Tools Scheduler",
    category: "MCP & Automation",
    period: "2025 – 2026",
    accessBadge: "PRIVATE REPO",
    summary:
      "Constraint-programming timetable generator powered by Google OR-Tools with drag-and-drop clash detection and automated WhatsApp schedule broadcasting.",
    highlightMetric: "OR-Tools Solver",
    stack: ["Google OR-Tools", "FastAPI", "Next.js", "PostgreSQL", "whatsapp-web.js"],
  },
  {
    title: "FactFinder — Knowledge Graph Explorer",
    category: "RAG & Agents",
    period: "Feb 2026",
    accessBadge: "PUBLIC GITHUB REPO",
    repoUrl: "https://github.com/AhmedIbrahim464503/FactFinder",
    summary:
      "Automated research assistant fetching ArXiv & web papers via LangChain agents to synthesize structured insights and interactive entity Knowledge Graphs.",
    highlightMetric: "ArXiv → Entity Graph",
    stack: ["FastAPI", "React", "LangChain", "OpenAI API", "Knowledge Graphs"],
  },
  {
    title: "A* Emergency Resource Graph AI",
    category: "Systems & ML",
    period: "Jan 2026",
    accessBadge: "PINNED GITHUB REPO",
    repoUrl: "https://github.com/AhmedIbrahim464503/AI-Based-Emergency-Resource-Allocation-System",
    summary:
      "Graph-theoretic emergency dispatch optimizer utilizing NetworkX and A* pathfinding with real-time demand weighting and distance-penalty minimization.",
    highlightMetric: "A* Graph Optimization",
    stack: ["Python", "NetworkX", "A* Search", "Graph Optimization"],
  },
  {
    title: "LinkMaster — Ubuntu Inode Optimizer",
    category: "Systems & ML",
    period: "Dec 2025",
    accessBadge: "PUBLIC GITHUB REPO",
    repoUrl: "https://github.com/AhmedIbrahim464503/LinkMaster",
    summary:
      "Modular Linux desktop filesystem inspector built with Python & PyQt5 featuring SHA-256 duplicate auditing, broken symlink repair, and multi-pass secure shredding.",
    highlightMetric: "Linux Inode Internals",
    stack: ["Python", "PyQt5", "Linux Filesystems", "SHA-256"],
  },
  {
    title: "NYC Congestion & Smart Routing ML",
    category: "Systems & ML",
    period: "Dec 2025",
    accessBadge: "PINNED GITHUB REPO",
    repoUrl: "https://github.com/AhmedIbrahim464503/Congestion-Prediction-And-Smart-Routing-System",
    summary:
      "Urban delivery congestion ML engine & Streamlit analytics suite quantifying rush-hour and heavy-truck slowdowns (-17.4 mph combined) via 5-fold cross-validated regressors.",
    highlightMetric: "5-Fold CV + Streamlit",
    stack: ["Python", "Scikit-Learn", "Streamlit", "Predictive Modeling"],
  },
];

export const careerTimeline: CareerEntry[] = [
  {
    id: "dataquartz-ft",
    period: "2026 – Present",
    badge: "CURRENT ROLE • LLMOPS",
    role: "Junior AI Engineer (LLMOps & AI Infrastructure)",
    organization: "DataQuartz",
    location: "Pakistan",
    summary:
      "Leading commercial LLM inference, open-weights model serving optimization, and production AI SaaS infrastructure at DataQuartz.",
    achievements: [
      "Engineered a commercial LLM Inference & Compute SaaS platform delivering low-latency OpenAI-compatible API access to open-weights foundation models via vLLM and GPUStack.",
      "Architected multi-tenant authentication, API key lifecycle management, real-time token usage metering, billing pipelines, and cluster-wide observability.",
      "Maximized GPU throughput across heterogeneous on-premise clusters using Continuous Batching, PagedAttention, model quantization, dynamic model loading, and Dockerized FastAPI/PostgreSQL/Redis services.",
    ],
    stack: ["vLLM", "GPUStack", "PagedAttention", "Quantization", "FastAPI", "PostgreSQL", "Redis", "Docker", "Linux"],
  },
  {
    id: "nust-fyp",
    period: "2026 – Present",
    badge: "FINAL YEAR RESEARCH",
    role: "Lead Edge-AI Systems Researcher — Ternary-Diagnostic",
    organization: "NUST SEECS",
    location: "Islamabad, Pakistan",
    summary:
      " spearheading the clinical text distillation branch and shared inference engine for a 1.58-bit ternary multimodal rural healthcare diagnostic suite (202+ commits).",
    achievements: [
      "Distilled Bio_ClinicalBERT into a 1.58-bit {-1, 0, +1} ternary clinical triage student achieving 0.761 AUROC and 0.051 Expected Calibration Error (ECE) on the NHAMCS cohort.",
      "Co-engineered the unified multimodal inference runtime integrating clinical text triage with 1.25 MB packed chest radiograph and respiratory audio ternary models.",
    ],
    stack: ["1.58-Bit Ternary LLMs", "PyTorch", "Bio_ClinicalBERT", "Distillation", "Edge AI"],
  },
  {
    id: "nust-bscs",
    period: "2023 – 2027",
    badge: "UNDERGRADUATE SCHOLAR",
    role: "Bachelor of Science in Computer Science",
    organization: "National University of Sciences & Technology (NUST), SEECS",
    location: "Islamabad, Pakistan",
    summary:
      "Rigorous systems and AI engineering foundation at Pakistan's premier school of electrical engineering and computer science.",
    achievements: [
      "Core Focus: Deep Learning, Machine Learning, Operating Systems, Distributed Systems, Database Systems, Data Structures & Algorithms, and Computer Networks.",
      "Built 14+ production-grade AI platforms, custom MCP servers, distributed WebSocket clusters, and Linux system utilities.",
    ],
    stack: ["Deep Learning", "Operating Systems", "Distributed Computing", "Algorithms", "Computer Networks"],
  },
  {
    id: "early-internships",
    period: "2025 – May 2026",
    badge: "FOUNDATIONAL INTERNSHIPS",
    role: "ML Engineering Benchmarks (CodeAlpha) & Community Operations (Alkhidmat)",
    organization: "CodeAlpha • Alkhidmat Foundation",
    location: "Pakistan",
    summary:
      "Early applied machine learning benchmarks and community workflow digitization.",
    achievements: [
      "Delivered high-precision ML benchmarks at CodeAlpha: 98.61% F1 / 0.9937 ROC-AUC clinical classification, >98.5% PyTorch CNN MNIST recognition, and 96.11% F1 credit scoring.",
      "Automated digital record workflows and coordinated humanitarian volunteer data operations during Summer 2025 at Alkhidmat Foundation.",
    ],
    stack: ["PyTorch", "Scikit-Learn", "XGBoost", "Workflow Automation"],
  },
];

export const honorPlates: HonorPlate[] = [
  {
    code: "DISTINCTION // 01",
    category: "ACADEMIC EXCELLENCE",
    title: "Gold Medalist",
    subtitle: "Awarded Board Gold Medal for top academic standing — Sahiwal Board.",
    accentHex: "#D9F938",
  },
  {
    code: "LEADERSHIP // 02",
    category: "EXECUTIVE REPRESENTATION",
    title: "College Head Boy",
    subtitle: "Led student coordination, institutional discipline, and peer representation.",
    accentHex: "#FF4D1C",
  },
  {
    code: "ATHLETICS // 03",
    category: "COMPETITIVE SPORT",
    title: "Cricket Champion",
    subtitle: "College cricket champion & active cricketer—teamwork and composure under pressure.",
    accentHex: "#2EE6A6",
  },
  {
    code: "CERTIFIED // 04",
    category: "ANTHROPIC • 2026",
    title: "Claude 101 & AI Fluency",
    subtitle: "Verified Anthropic certifications in Claude workflows, evaluation & AI adoption frameworks.",
    accentHex: "#F59E0B",
  },
];

export const engineeringOfferings: EngineeringOffering[] = [
  {
    code: "CAPABILITY 01",
    title: "LLMOps & Open-Weights Serving",
    badge: "vLLM • GPUStack",
    summary:
      "Deploy private, multi-tenant, OpenAI-compatible inference clusters with quantized open-source models, metering, and sub-50ms TTFT.",
    deliverables: [
      "vLLM / GPUStack / SGLang cluster setup & GPU scheduling",
      "FP8, AWQ, GPTQ & 1.58-bit quantization + PagedAttention tuning",
      "Multi-tenant API key auth, usage metering & Prometheus/Grafana SLAs",
    ],
    inquirySubject: "Architecture Inquiry: LLMOps & Open-Weights Inference Cluster",
  },
  {
    code: "CAPABILITY 02",
    title: "Agent Harnesses, MCP & LangGraph",
    badge: "Stateful Autonomy",
    summary:
      "Architect production agent harnesses, custom Model Context Protocol servers, and fault-tolerant multi-agent workflows with human approval gates.",
    deliverables: [
      "Stateful LangGraph pipelines with durable checkpoints & rollback",
      "Custom MCP tool servers, OpenClaw agents & sandboxed environments",
      "Deterministic Pydantic contracts & Human-in-the-Loop governance",
    ],
    inquirySubject: "Architecture Inquiry: Stateful Agent Harness / MCP System",
  },
  {
    code: "CAPABILITY 03",
    title: "Multimodal Hybrid RAG & Backends",
    badge: "Zero-Hallucination",
    summary:
      "Build citation-verified RAG engines across text, PDF, audio, and video paired with high-concurrency FastAPI & WebSocket backends.",
    deliverables: [
      "pgvector HNSW + lexical FTS hybrid fusion & Cross-Encoder reranking",
      "BGE-M3, CLIP, Faster-Whisper & LayoutLMv3 document intelligence",
      "Horizontally scaled Nginx, Redis Pub/Sub & Celery distributed backends",
    ],
    inquirySubject: "Architecture Inquiry: Multimodal Hybrid RAG & Distributed Backend",
  },
];
