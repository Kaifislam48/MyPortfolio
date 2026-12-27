"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const INTRO_SESSION_KEY = "mr-kaif-intro-entered";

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
          aria-label="Mr Kaif Portfolio"
        >
          <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-75" />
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
              Mr. Kaif Portfolio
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
