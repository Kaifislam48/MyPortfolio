"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const INTRO_SESSION_KEY = "mr-kaif-intro-entered";

interface FallingTerm {
  text: string;
  category: string;
  definition: string;
  realWorld: string;
  example: string;
  left: string;
  duration: string;
  delay: string;
  size: number;
  opacity: number;
}

const FALLING_TERMS: FallingTerm[] = [
  {
    text: "LLMs",
    category: "Generative AI",
    definition: "Large neural networks trained on vast text and code to understand context, reason, and generate fluent output.",
    realWorld: "Powers copilots, contract review, support triage, and automated report generation.",
    example: "Reading a 40-page vendor contract and flagging auto-renewal traps in 5 seconds.",
    left: "4%",
    duration: "24s",
    delay: "-2s",
    size: 15,
    opacity: 0.56
  },
  {
    text: "RAG",
    category: "AI Architecture",
    definition: "Retrieval-Augmented Generation fetches private, up-to-date facts before the LLM writes its answer, reducing hallucinations.",
    realWorld: "Used in enterprise knowledge bots, legal Q&A, and policy assistants.",
    example: "An HR bot pulling the exact 2026 leave rule from your PDF before answering an employee.",
    left: "10%",
    duration: "27s",
    delay: "-13s",
    size: 15,
    opacity: 0.5
  },
  {
    text: "Agentic AI",
    category: "Autonomous Systems",
    definition: "AI that plans multi-step goals, calls tools, checks results, and recovers from errors with minimal prompting.",
    realWorld: "Automates ticket resolution, lead qualification, debugging, and ops workflows.",
    example: "Checking inventory, drafting a supplier PO, and requesting manager approval automatically.",
    left: "15%",
    duration: "30s",
    delay: "-7s",
    size: 14,
    opacity: 0.52
  },
  {
    text: "MCP",
    category: "AI Protocol",
    definition: "Model Context Protocol gives AI models a secure, standardized plug-in interface to external APIs, databases, and tools.",
    realWorld: "Lets assistants like Claude safely read contracts, query SQL, and run verified actions.",
    example: "RenewGuard exposing contract extraction & risk-scoring tools directly to Claude via MCP.",
    left: "21%",
    duration: "23s",
    delay: "-16s",
    size: 14,
    opacity: 0.48
  },
  {
    text: "Transformers",
    category: "Deep Learning",
    definition: "The attention-based neural architecture that lets models weigh relationships between every word, patch, or token in parallel.",
    realWorld: "Drives translation, code completion, summarization, and multimodal understanding.",
    example: "Knowing \"it\" refers to \"the invoice\" rather than \"the email\" in a long paragraph.",
    left: "26%",
    duration: "32s",
    delay: "-4s",
    size: 13,
    opacity: 0.45
  },
  {
    text: "Multi-Agent Systems",
    category: "Autonomous Systems",
    definition: "Specialized AI agents collaborating in roles such as planner, researcher, builder, and verifier.",
    realWorld: "Handles complex workflows like research synthesis, QA automation, and analytics.",
    example: "One agent extracts numbers from a report while another audits the math before sending.",
    left: "6%",
    duration: "34s",
    delay: "-20s",
    size: 13,
    opacity: 0.44
  },
  {
    text: "Embeddings",
    category: "ML Fundamentals",
    definition: "Dense number vectors encoding semantic meaning so machines can measure how similar two pieces of text or media are.",
    realWorld: "Enables semantic search, resume-to-job matching, and recommendations.",
    example: "Matching \"ML Engineer\" with \"Applied AI Scientist\" even without identical keywords.",
    left: "18%",
    duration: "26s",
    delay: "-22s",
    size: 14,
    opacity: 0.5
  },
  {
    text: "AI Evaluation",
    category: "Reliability",
    definition: "Structured testing of accuracy, groundedness, latency, safety, and regressions before shipping LLM changes.",
    realWorld: "Prevents broken prompts and silent hallucinations from reaching real users.",
    example: "Running 200 golden Q&A pairs on every PR to catch accuracy drops before deploy.",
    left: "2%",
    duration: "29s",
    delay: "-3s",
    size: 13,
    opacity: 0.48
  },
  {
    text: "LangGraph",
    category: "AI Framework",
    definition: "A stateful graph framework for building reliable, looping, human-in-the-loop LLM agent workflows.",
    realWorld: "Powers approval-gated financial assistants, support bots, and extraction pipelines.",
    example: "Pausing an AI refund workflow for manager approval when the amount exceeds ₹5,000.",
    left: "23%",
    duration: "28s",
    delay: "-9s",
    size: 14,
    opacity: 0.5
  },
  {
    text: "Research",
    category: "Innovation",
    definition: "Turning new papers, benchmarks, and model techniques into measurable production improvements.",
    realWorld: "Converts ideas like efficient small models and better evals into real product edges.",
    example: "Swapping a heavy cloud LLM for a tuned 3B model to cut latency and cost by 80%.",
    left: "12%",
    duration: "33s",
    delay: "-25s",
    size: 14,
    opacity: 0.52
  },
  {
    text: "System Design",
    category: "Architecture",
    definition: "Structuring scalable, fault-tolerant services, caches, databases, and queues with clear trade-offs.",
    realWorld: "Keeps fast-growing apps reliable under heavy traffic without runaway cost.",
    example: "Adding Redis caching + read replicas so dashboard queries drop from 2s to 40ms.",
    left: "72%",
    duration: "29s",
    delay: "-5s",
    size: 14,
    opacity: 0.5
  },
  {
    text: "Distributed Systems",
    category: "Architecture",
    definition: "Multiple networked machines coordinating state, retries, and consistency to act as one reliable system.",
    realWorld: "Powers global cloud platforms, real-time analytics, and payment backends.",
    example: "Using idempotency keys so a retried payment request never charges a user twice.",
    left: "78%",
    duration: "34s",
    delay: "-18s",
    size: 13,
    opacity: 0.44
  },
  {
    text: "FastAPI",
    category: "Backend",
    definition: "High-speed Python API framework with Pydantic type validation, async I/O, and automatic OpenAPI docs.",
    realWorld: "Ideal for serving ML/LLM inference APIs, RAG pipelines, and microservices.",
    example: "Validating voice-parsed ledger entries with Pydantic before writing to PostgreSQL.",
    left: "85%",
    duration: "24s",
    delay: "-11s",
    size: 14,
    opacity: 0.54
  },
  {
    text: "TypeScript",
    category: "Language",
    definition: "Statically typed JavaScript that catches contract bugs before runtime and makes refactoring safe.",
    realWorld: "Industry standard for scalable React/Next.js frontends and full-stack APIs.",
    example: "Catching a renamed API field during build time instead of crashing in production.",
    left: "90%",
    duration: "28s",
    delay: "-2s",
    size: 14,
    opacity: 0.5
  },
  {
    text: "Kubernetes",
    category: "Cloud & DevOps",
    definition: "Container orchestrator automating deployment, autoscaling, self-healing, and rolling updates.",
    realWorld: "Runs resilient production AI and web workloads across clouds with zero downtime.",
    example: "Auto-scaling from 3 to 20 API pods during a traffic spike, then scaling back down.",
    left: "75%",
    duration: "31s",
    delay: "-14s",
    size: 13,
    opacity: 0.46
  },
  {
    text: "PyTorch",
    category: "Deep Learning",
    definition: "Flexible deep learning framework for training, fine-tuning, and running neural networks on GPUs.",
    realWorld: "Backbone for custom NLP, vision, and LoRA fine-tuning workflows.",
    example: "Fine-tuning a classifier on domain tickets to sort urgent bugs with 94% precision.",
    left: "81%",
    duration: "26s",
    delay: "-21s",
    size: 15,
    opacity: 0.55
  },
  {
    text: "Vector Search",
    category: "Data & AI",
    definition: "Fast nearest-neighbor lookup over embeddings to find conceptually related data in milliseconds.",
    realWorld: "Powers hybrid RAG search, deduplication, and personalized recommendations.",
    example: "Searching 1M support docs by meaning to surface the exact fix in under 30ms.",
    left: "88%",
    duration: "32s",
    delay: "-9s",
    size: 13,
    opacity: 0.48
  },
  {
    text: "SLMs",
    category: "Efficient AI",
    definition: "Small Language Models engineered to run fast, privately, and cheaply on local or edge hardware.",
    realWorld: "Enables offline voice assistants, low-latency routing, and privacy-first AI apps.",
    example: "DukaanOS AI running Qwen2.5:3B locally with Ollama for multilingual voice bookkeeping.",
    left: "94%",
    duration: "22s",
    delay: "-15s",
    size: 14,
    opacity: 0.52
  },
  {
    text: "Azure AI",
    category: "Cloud AI",
    definition: "Microsoft's cloud AI suite for enterprise LLMs, speech, vision, and secure vector search.",
    realWorld: "Lets regulated businesses ship compliant AI copilots with RBAC and observability.",
    example: "Hosting an internal copilot inside a private VNet with audit logs and content safety.",
    left: "70%",
    duration: "27s",
    delay: "-23s",
    size: 14,
    opacity: 0.48
  },
  {
    text: "PostgreSQL",
    category: "Database",
    definition: "Battle-tested relational database known for ACID transactions, analytical SQL, and pgvector.",
    realWorld: "Stores financial ledgers, SaaS workspaces, and B2B booking analytics.",
    example: "Row-locking a balance update so two simultaneous repayments never corrupt a ledger.",
    left: "86%",
    duration: "30s",
    delay: "-26s",
    size: 13,
    opacity: 0.45
  },
  {
    text: "A2A Protocol",
    category: "AI Protocol",
    definition: "Agent-to-Agent protocol letting independent AI agents discover skills and delegate tasks safely.",
    realWorld: "Connects specialized agents across teams or vendors for multi-system automation.",
    example: "A sales agent delegating invoice verification directly to a finance agent.",
    left: "34%",
    duration: "30s",
    delay: "-14s",
    size: 13,
    opacity: 0.42
  },
  {
    text: "Docker",
    category: "Cloud & DevOps",
    definition: "Packages apps, runtime, and dependencies into portable containers that run identically anywhere.",
    realWorld: "Eliminates environment bugs across local dev, CI/CD, and cloud production.",
    example: "Launching FastAPI, PostgreSQL, and Nginx together with one docker compose up.",
    left: "44%",
    duration: "27s",
    delay: "-6s",
    size: 13,
    opacity: 0.42
  },
  {
    text: "REST APIs",
    category: "Backend",
    definition: "Stateless HTTP interface pattern enabling clean communication between clients, services, and AI models.",
    realWorld: "Connects frontends, mobile apps, webhooks, and external SaaS platforms.",
    example: "Sending POST /contracts/analyze and receiving structured risk JSON back.",
    left: "56%",
    duration: "26s",
    delay: "-18s",
    size: 13,
    opacity: 0.42
  },
  {
    text: "CI/CD",
    category: "DevOps",
    definition: "Automated pipelines that lint, test, build, and deploy every commit continuously.",
    realWorld: "Lets teams ship faster with fewer production regressions.",
    example: "GitHub Actions running tests and auto-deploying your Next.js portfolio on every push.",
    left: "64%",
    duration: "29s",
    delay: "-11s",
    size: 13,
    opacity: 0.42
  }
];

export default function IntroScreen({ onEnter }: { onEnter?: () => void }) {
  const [visible, setVisible] = useState(true);
  const [hoveredTerm, setHoveredTerm] = useState<{ term: FallingTerm; x: number; y: number } | null>(null);
  const [selectedTerm, setSelectedTerm] = useState<{ term: FallingTerm; x: number; y: number } | null>(null);

  const active = selectedTerm ?? hoveredTerm;
  const activeTerm = active?.term ?? null;

  const getAnchoredPos = (el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const cardW = Math.min(390, window.innerWidth - 32);
    const cardH = 245;
    const rawX = rect.left + rect.width / 2 - cardW / 2;
    const x = Math.max(16, Math.min(window.innerWidth - cardW - 16, rawX));
    const showAbove = rect.bottom + cardH + 16 > window.innerHeight;
    const y = showAbove ? Math.max(16, rect.top - cardH - 12) : rect.bottom + 12;
    return { x, y };
  };

  const handleEnter = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "true");
    } catch {
      // ignore storage restrictions
    }
    document.body.style.overflow = "";
    setVisible(false);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    onEnter?.();
  }, [onEnter]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(INTRO_SESSION_KEY) === "true") {
        setVisible(false);
        return;
      }
    } catch {
      // ignore storage restrictions
    }
    if (!visible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      if (e.key === "Escape") {
        setSelectedTerm(null);
        setHoveredTerm(null);
        return;
      }
      if ((e.key === "Enter" || e.key === " ") && !selectedTerm) {
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [handleEnter, selectedTerm, visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="bg-hero-gradient fixed inset-0 z-[100] flex items-center justify-center px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Kaif Islam"
          onClick={() => {
            if (selectedTerm) setSelectedTerm(null);
          }}
        >
          <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-75" />

          {/* Interactive falling technical terms */}
          <div
            aria-label="Interactive AI and engineering concepts"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {FALLING_TERMS.map((term) => {
              const isPaused = selectedTerm !== null || hoveredTerm?.term.text === term.text;
              const isSelected = selectedTerm?.term.text === term.text;
              const isHovered = hoveredTerm?.term.text === term.text;
              return (
                <button
                  key={term.text}
                  type="button"
                  onMouseEnter={(e) => {
                    const pos = getAnchoredPos(e.currentTarget);
                    setHoveredTerm({ term, ...pos });
                  }}
                  onMouseLeave={() =>
                    setHoveredTerm((curr) => (curr?.term.text === term.text ? null : curr))
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    const pos = getAnchoredPos(e.currentTarget);
                    setSelectedTerm((curr) => (curr?.term.text === term.text ? null : { term, ...pos }));
                  }}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: term.left,
                    fontSize: term.size,
                    fontWeight: 700,
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                    letterSpacing: "0.05em",
                    color: isSelected || isHovered ? "var(--color-accent-primary)" : "var(--color-text-primary)",
                    opacity: 0,
                    whiteSpace: "nowrap",
                    willChange: "transform, opacity",
                    animation: `tech-rain-fall ${term.duration} linear ${term.delay} infinite`,
                    animationPlayState: isPaused ? "paused" : "running",
                    filter: `opacity(${isSelected || isHovered ? 1 : term.opacity})`,
                    cursor: "pointer",
                    pointerEvents: "auto",
                    background: isSelected || isHovered ? "var(--color-surface-card)" : "transparent",
                    border: isSelected || isHovered ? "1px solid var(--color-border-hover)" : "1px solid transparent",
                    borderRadius: 999,
                    padding: "4px 10px",
                    boxShadow: isSelected || isHovered ? "0 8px 24px var(--color-glow-primary)" : "none",
                    transition: "color 0.15s ease, background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease",
                    zIndex: isSelected || isHovered ? 20 : 1
                  }}
                >
                  {term.text}
                </button>
              );
            })}
          </div>

          <div
            className="pointer-events-none absolute h-[480px] w-[480px] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, var(--color-glow-primary), transparent 68%)" }}
          />

          {/* Main welcome card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative z-10 flex w-full max-w-lg flex-col items-center rounded-3xl px-8 py-14 text-center sm:px-12"
          >
            <div
              className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-bold tracking-wider shadow-glow-accent"
              style={{
                background: "linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-tertiary))",
                color: "#ffffff"
              }}
            >
              KI
            </div>

            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-surface-base)] px-3.5 py-1 text-[11px] font-medium tracking-wide text-white/75">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
              Available for Opportunities · Bengaluru
            </p>

            <h1 className="gradient-text mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Kaif Islam
            </h1>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70 sm:text-base">
              Forward Deployed Engineer
            </p>

            <div className="my-8 h-px w-full max-w-[220px] bg-gradient-to-r from-transparent via-[var(--color-border-hover)] to-transparent opacity-60" />

            <motion.button
              type="button"
              onClick={handleEnter}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="btn-accent group inline-flex items-center gap-2.5 rounded-xl px-8 py-3.5 text-sm font-semibold text-black shadow-glow-theme transition-shadow duration-200 hover:shadow-glow-theme-lg"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary), var(--color-accent-tertiary))",
                backgroundSize: "200% auto",
                animation: "gradient-shift 4s ease infinite"
              }}
            >
              Enter Portfolio
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>

            <p className="mt-5 text-[11px] tracking-wide text-white/50">
              Hover or click any falling concept to explore · or press{" "}
              <span className="rounded border border-[var(--color-border-subtle)] bg-[var(--color-surface-base)] px-1.5 py-0.5 font-mono text-[10px] text-white/75">
                Enter
              </span>
            </p>
          </motion.div>

          {/* Pop-up inspector card anchored right at the hovered / clicked term */}
          <AnimatePresence>
            {active && activeTerm ? (
              <motion.aside
                key={activeTerm.text}
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="glass-card fixed z-30 w-[min(390px,calc(100%-2rem))] rounded-2xl p-5 text-left shadow-glow-theme"
                style={{
                  left: active.x,
                  top: active.y,
                  borderColor: "var(--color-border-hover)"
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                      style={{
                        background: "var(--color-glow-primary)",
                        color: "var(--color-accent-primary)"
                      }}
                    >
                      {activeTerm.category}
                    </span>
                    <h2 className="mt-1.5 text-lg font-bold text-white">{activeTerm.text}</h2>
                  </div>
                  {selectedTerm ? (
                    <button
                      type="button"
                      onClick={() => setSelectedTerm(null)}
                      aria-label="Close and resume animation"
                      className="rounded-lg border border-[var(--color-border-subtle)] p-1 text-white/60 transition hover:text-white"
                    >
                      <X size={15} />
                    </button>
                  ) : null}
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-white/75 sm:text-sm">
                  {activeTerm.definition}
                </p>
                <p className="mt-2.5 border-l-2 pl-3 text-xs leading-relaxed text-white/85" style={{ borderColor: "var(--color-accent-primary)" }}>
                  <span className="font-semibold" style={{ color: "var(--color-accent-primary)" }}>Real-world use: </span>
                  {activeTerm.realWorld}
                </p>
                <p className="mt-2.5 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-base)] px-3 py-2 text-xs leading-relaxed text-white/85">
                  <span className="font-semibold" style={{ color: "var(--color-accent-primary)" }}>Example: </span>
                  {activeTerm.example}
                </p>
                {selectedTerm ? (
                  <p className="mt-3 text-[10px] tracking-wide text-white/50">
                    Paused · Click outside, press Esc, or close to resume
                  </p>
                ) : null}
              </motion.aside>
            ) : null}
          </AnimatePresence>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
