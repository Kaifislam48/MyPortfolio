"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const INTRO_SESSION_KEY = "mr-kaif-intro-entered";

export default function IntroScreen({ onEnter }: { onEnter?: () => void }) {
  const [visible, setVisible] = useState(true);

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
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const handleEnter = () => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "true");
    } catch {
      // ignore storage restrictions
    }
    document.body.style.overflow = "";
    setVisible(false);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    onEnter?.();
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="bg-hero-gradient fixed inset-0 z-[100] flex items-center justify-center px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to Mr Kaif Portfolio"
        >
          <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-70" />
          <div
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, var(--color-glow-primary), transparent 68%)" }}
          />
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card relative z-10 flex w-full max-w-xl flex-col items-center rounded-3xl px-8 py-14 text-center sm:px-12"
          >
            <p className="badge-pulse mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-primary)]/25 bg-[var(--color-accent-primary)]/10 px-4 py-1.5 text-xs font-medium text-white/90">
              <Sparkles size={14} style={{ color: "var(--color-accent-primary)" }} /> Welcome
            </p>
            <h1 className="gradient-text text-4xl font-extrabold tracking-tight sm:text-5xl">
              Mr Kaif Portfolio
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
              AI &amp; ML Engineer · Full-Stack Developer · Bengaluru, India
            </p>
            <motion.button
              type="button"
              onClick={handleEnter}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-accent group mt-9 inline-flex items-center gap-2.5 rounded-2xl px-8 py-3.5 text-sm font-semibold text-black shadow-glow-theme transition-shadow duration-200 hover:shadow-glow-theme-lg sm:text-base"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary), var(--color-accent-tertiary))",
                backgroundSize: "200% auto",
                animation: "gradient-shift 4s ease infinite"
              }}
            >
              Mr Kaif Portfolio
              <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>
            <p className="mt-5 text-xs text-white/50">Click to open portfolio</p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
