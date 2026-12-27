"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const INTRO_SESSION_KEY = "mr-kaif-intro-entered";

const FALLING_TERMS: {
  text: string;
  left: string;
  duration: string;
  delay: string;
  size: number;
  opacity: number;
}[] = [
  { text: "LLMs", left: "4%", duration: "13s", delay: "-1s", size: 12, opacity: 0.34 },
  { text: "RAG", left: "9%", duration: "15s", delay: "-7s", size: 13, opacity: 0.3 },
  { text: "Agentic AI", left: "14%", duration: "17s", delay: "-4s", size: 12, opacity: 0.32 },
  { text: "MCP", left: "20%", duration: "12s", delay: "-9s", size: 11, opacity: 0.28 },
  { text: "Transformers", left: "26%", duration: "18s", delay: "-2s", size: 11, opacity: 0.26 },
  { text: "Multi-Agent Systems", left: "7%", duration: "20s", delay: "-11s", size: 11, opacity: 0.25 },
  { text: "Embeddings", left: "17%", duration: "14s", delay: "-12s", size: 12, opacity: 0.3 },
  { text: "AI Evaluation", left: "3%", duration: "16s", delay: "-6s", size: 11, opacity: 0.27 },
  { text: "LangGraph", left: "23%", duration: "15s", delay: "-5s", size: 12, opacity: 0.3 },
  { text: "Research", left: "12%", duration: "19s", delay: "-14s", size: 12, opacity: 0.28 },
  { text: "System Design", left: "72%", duration: "16s", delay: "-3s", size: 12, opacity: 0.3 },
  { text: "Distributed Systems", left: "78%", duration: "19s", delay: "-10s", size: 11, opacity: 0.25 },
  { text: "FastAPI", left: "84%", duration: "13s", delay: "-6s", size: 12, opacity: 0.32 },
  { text: "TypeScript", left: "90%", duration: "15s", delay: "-1s", size: 12, opacity: 0.3 },
  { text: "Kubernetes", left: "75%", duration: "17s", delay: "-8s", size: 11, opacity: 0.26 },
  { text: "PyTorch", left: "81%", duration: "14s", delay: "-12s", size: 12, opacity: 0.31 },
  { text: "Vector Search", left: "88%", duration: "18s", delay: "-5s", size: 11, opacity: 0.28 },
  { text: "SLMs", left: "94%", duration: "12s", delay: "-9s", size: 12, opacity: 0.3 },
  { text: "Azure AI", left: "70%", duration: "15s", delay: "-13s", size: 11, opacity: 0.27 },
  { text: "PostgreSQL", left: "86%", duration: "16s", delay: "-15s", size: 11, opacity: 0.25 },
  { text: "A2A Protocol", left: "34%", duration: "17s", delay: "-8s", size: 11, opacity: 0.22 },
  { text: "Docker", left: "44%", duration: "15s", delay: "-3s", size: 11, opacity: 0.2 },
  { text: "REST APIs", left: "56%", duration: "14s", delay: "-10s", size: 11, opacity: 0.2 },
  { text: "CI/CD", left: "64%", duration: "16s", delay: "-6s", size: 11, opacity: 0.22 }
];

export default function IntroScreen({ onEnter }: { onEnter?: () => void }) {
  const [visible, setVisible] = useState(true);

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
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [handleEnter]);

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
        >
          <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-75" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {FALLING_TERMS.map((term) => (
              <span
                key={term.text}
                style={{
                  position: "absolute",
                  top: 0,
                  left: term.left,
                  fontSize: term.size,
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                  letterSpacing: "0.06em",
                  color: "var(--color-accent-primary)",
                  opacity: 0,
                  whiteSpace: "nowrap",
                  willChange: "transform, opacity",
                  animation: `tech-rain-fall ${term.duration} linear ${term.delay} infinite`,
                  filter: `opacity(${term.opacity})`
                }}
              >
                {term.text}
              </span>
            ))}
          </div>
          <div
            className="pointer-events-none absolute h-[480px] w-[480px] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, var(--color-glow-primary), transparent 68%)" }}
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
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
              or press <span className="rounded border border-[var(--color-border-subtle)] bg-[var(--color-surface-base)] px-1.5 py-0.5 font-mono text-[10px] text-white/75">Enter</span>
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
