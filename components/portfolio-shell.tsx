"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  Award,
  BookOpen,
  Bot,
  Box,
  Briefcase,
  Check,
  Cloud,
  Code,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FlaskConical,
  GitBranch,
  Globe,
  GraduationCap,
  Image as LucideImage,
  Layers,
  Mail,
  MapPin,
  Mic,
  Music,
  NotebookPen,
  Palette,
  PenTool,
  Phone,
  Presentation,
  Search,
  Sparkles,
  SquareTerminal,
  Video,
  Wand,
  X,
  Zap
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, type ComponentType } from "react";
import {
  aiStackWorkflow,
  certifications,
  uiUxDesign,
  codingProfiles,
  personalInfo,
  PortfolioView,
  profileViews,
  projects,
  skills,
  timeline,
  type AiStackIconKey
} from "@/constants/data";
import { cn } from "@/utils/cn";
import { AI_TOOL_DETAILS } from "@/constants/tool-details";
import { SKILL_INSIGHTS } from "@/constants/skill-insights";
import CommandPalette from "./command-palette";
import IntroScreen from "./intro-screen";
import PortfolioAssistant from "./portfolio-assistant";

function TypingHeadline({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setIndex(0);
    setText("");
    setDeleting(false);
  }, [words]);

  useEffect(() => {
    const current = words[index % words.length];
    const speed = deleting ? 55 : 95;
    const timeout = setTimeout(() => {
      const next = deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1);
      setText(next);
      if (!deleting && next === current) {
        setTimeout(() => setDeleting(true), 900);
      }
      if (deleting && next.length === 0) {
        setDeleting(false);
        setIndex((prev) => prev + 1);
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [deleting, index, text, words]);

  return <span className="text-neon">{text}<span className="animate-pulse">|</span></span>;
}

const springCard = { type: "spring" as const, stiffness: 820, damping: 28, mass: 0.45 };
const hoverCardFlex = undefined;
const hoverPanelLift = { y: -4, transition: springCard };

const AI_STACK_ICONS: Record<
  AiStackIconKey,
  ComponentType<{ size?: number; className?: string; strokeWidth?: number }>
> = {
  sparkles: Sparkles,
  bot: Bot,
  layers: Layers,
  cpu: Cpu,
  terminal: SquareTerminal,
  github: Code,
  cloud: Cloud,
  wand: Wand,
  image: LucideImage,
  video: Video,
  box: Box,
  mic: Mic,
  music: Music,
  notebook: NotebookPen,
  search: Search,
  book: BookOpen,
  presentation: Presentation,
  flask: FlaskConical,
  gitBranch: GitBranch,
  zap: Zap
};

const UI_UX_ICONS = {
  pen: PenTool,
  palette: Palette
} as const;

export default function PortfolioShell() {
  const [view, setView] = useState<PortfolioView>("ai");
  const [projectFilter, setProjectFilter] = useState<"all" | "ai" | "software">("all");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [flippedTool, setFlippedTool] = useState<string | null>(null);
  const [activeSkill, setActiveSkill] = useState<{ name: string; category: string; x: number; y: number } | null>(null);
  const [activeSection, setActiveSection] = useState<string>("about");
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const ids = ["about", "skills", "projects", "experience", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((curr) => !curr);
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  const getSkillCardPos = (el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const cardW = Math.min(360, window.innerWidth - 32);
    const cardH = 190;
    const rawX = rect.left + rect.width / 2 - cardW / 2;
    const x = Math.max(16, Math.min(window.innerWidth - cardW - 16, rawX));
    const showAbove = rect.bottom + cardH + 14 > window.innerHeight;
    const y = showAbove ? Math.max(16, rect.top - cardH - 10) : rect.bottom + 10;
    return { x, y };
  };
  const containerRef = useRef<HTMLElement>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // fallback silently if clipboard API unavailable
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowTop(y > 420);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPercent(maxScroll > 0 ? Math.min(100, Math.round((y / maxScroll) * 100)) : 0);
      setActiveSkill(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const navEntries = performance.getEntriesByType?.("navigation") as PerformanceNavigationTiming[] | undefined;
    const isReload = navEntries?.[0]?.type === "reload";

    const forceTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    if (isReload || !window.location.hash) {
      if (isReload && window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      forceTop();
      requestAnimationFrame(forceTop);
      const t = window.setTimeout(forceTop, 120);
      return () => window.clearTimeout(t);
    }

    const id = window.location.hash.slice(1);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
    });
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.2
  });
  const orbY = useTransform(scrollYProgress, [0, 1], [0, -130]);
  const orbYSecondary = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const activeProfile = profileViews[view];
  const activeSkills = skills
    .filter((group) => activeProfile.priorityCategories.includes(group.category))
    .sort((a, b) => activeProfile.priorityCategories.indexOf(a.category) - activeProfile.priorityCategories.indexOf(b.category));
  const aiProjectCount = projects.filter((p) => p.type === "ai").length;
  const softwareProjectCount = projects.filter((p) => p.type === "software").length;
  const filteredProjects = [...projects]
    .filter((project) => (projectFilter === "all" ? true : project.type === projectFilter))
    .sort((a, b) => Number(b.type === view) - Number(a.type === view));

  const activeTiltCardRef = useRef<HTMLElement | null>(null);

  const resetCardTilt = (card: HTMLElement | null) => {
    if (!card) return;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  };

  const handleSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = (e.target as HTMLElement | null)?.closest(".spotlight-card") as HTMLElement | null;
    if (activeTiltCardRef.current && activeTiltCardRef.current !== card) {
      resetCardTilt(activeTiltCardRef.current);
    }
    activeTiltCardRef.current = card;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
    card.style.setProperty("--tilt-x", `${(-py * 10).toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${(px * 12).toFixed(2)}deg`);
  };

  const handleSpotlightLeave = () => {
    resetCardTilt(activeTiltCardRef.current);
    activeTiltCardRef.current = null;
  };

  return (
    <main
      ref={containerRef}
      onMouseMove={handleSpotlightMove}
      onMouseLeave={handleSpotlightLeave}
      className="relative overflow-x-clip bg-hero-gradient text-white"
    >
      <IntroScreen />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSwitchView={setView}
        onCopyEmail={handleCopyEmail}
      />
      <PortfolioAssistant />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_-5%,rgba(56,224,245,0.06),transparent_58%)]" />
      {/* Scroll progress bar — gradient uses theme accent colors */}
      <motion.div
        style={{ scaleX, background: "linear-gradient(90deg, var(--color-accent-primary), var(--color-accent-secondary), var(--color-accent-tertiary))" }}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left shadow-[0_0_20px_var(--color-glow-primary)]"
      />
      <motion.div
        style={{ y: orbY, background: "radial-gradient(circle, var(--color-glow-primary), transparent 70%)" }}
        className="pointer-events-none absolute -left-20 top-12 h-72 w-72 rounded-full opacity-70 blur-3xl"
      />
      <motion.div
        style={{ y: orbYSecondary, background: "radial-gradient(circle, var(--color-glow-secondary), transparent 70%)" }}
        className="pointer-events-none absolute -right-20 top-[30rem] h-80 w-80 rounded-full opacity-70 blur-3xl"
      />
      <div className="hero-grid-bg pointer-events-none fixed inset-0 opacity-60" />
      <section className="mx-auto min-h-screen max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <motion.nav
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-nav sticky top-4 z-40 mb-14 flex items-center justify-between gap-4 rounded-2xl px-4 py-2.5 shadow-glow-theme"
        >
          <a href="#" className="gradient-text text-sm font-bold tracking-wide">
            {personalInfo.name}
          </a>
          <div className="hidden items-center gap-1.5 text-xs font-medium text-white/70 md:flex">
            {[
              { id: "about", label: "About" },
              { id: "skills", label: "Skills" },
              { id: "projects", label: "Projects" },
              { id: "experience", label: "Experience" },
              { id: "contact", label: "Contact" }
            ].map((nav) => {
              const isCurrent = activeSection === nav.id;
              return (
                <a
                  key={nav.id}
                  href={`#${nav.id}`}
                  className={cn(
                    "rounded-full px-3 py-1.5 transition-all duration-150",
                    isCurrent
                      ? "bg-[var(--color-glow-primary)] font-semibold"
                      : "hover:text-white"
                  )}
                  style={isCurrent ? { color: "var(--color-accent-primary)" } : undefined}
                >
                  {nav.label}
                </a>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick search"
              className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-[11px] font-medium text-white/70 transition-all duration-150 hover:border-[var(--color-border-hover)] hover:text-white sm:inline-flex"
            >
              <Search size={12} style={{ color: "var(--color-accent-primary)" }} />
              <span>Search</span>
              <kbd
                className="rounded border px-1 font-mono text-[9px]"
                style={{ borderColor: "var(--color-border-subtle)", color: "var(--color-text-secondary)" }}
              >
                Ctrl K
              </kbd>
            </button>
            <div className="flex gap-1.5 rounded-full border border-white/15 bg-black/30 p-1">
            <button
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-300",
                view === "ai"
                  ? "btn-accent bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-black shadow-glow-accent"
                  : "text-white/60 hover:text-white"
              )}
              onClick={() => setView("ai")}
            >
              AI Engineer
            </button>
            <button
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-300",
                view === "software"
                  ? "btn-accent bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-black shadow-glow-accent"
                  : "text-white/60 hover:text-white"
              )}
              onClick={() => setView("software")}
            >
              Software Engineer
            </button>
          </div>
          </div>
        </motion.nav>

        <section className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="space-y-6"
          >
            <p className="badge-pulse inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-primary)]/25 bg-[var(--color-accent-primary)]/10 px-4 py-1 text-xs text-white/90">
              <Sparkles size={14} className="icon-glow" style={{ color: 'var(--color-accent-primary)' }} /> {activeProfile.focusLabel}
            </p>
            <h1 className="gradient-text text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {activeProfile.title}
            </h1>
            <p className="max-w-xl text-base text-white/80 sm:text-lg">{activeProfile.tagline}</p>
            <p className="text-base text-white/80">
              Crafting <TypingHeadline words={activeProfile.typingWords} />
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <motion.div whileHover={{ y: -3, scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                <a
                  href="/resumes/KaifIslam_AIEngineerResume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  download
                  className="btn-accent group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--color-accent-secondary)] via-[var(--color-accent-tertiary)] to-[var(--color-accent-primary)] px-4 py-2.5 text-sm font-semibold text-black shadow-glow-theme transition-all duration-300 hover:scale-[1.02] hover:shadow-glow-theme-lg"
                  style={{ backgroundSize: '200% auto', animation: 'gradient-shift 4s ease infinite' }}
                >
                  Resume
                  <Download size={15} className="transition group-hover:translate-y-0.5" />
                </a>
              </motion.div>
              <a
                href="#contact"
                className="glow-border inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-[var(--color-accent-primary)]/50 hover:bg-white/10"
              >
                Contact Me <ArrowRight size={15} />
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="mx-auto w-fit"
          >
            <motion.div
              whileHover={{ scale: 1.05, transition: springCard }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="relative overflow-hidden rounded-full"
              style={{
                padding: 3,
                background: 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary), var(--color-accent-tertiary), var(--color-accent-primary))',
                backgroundSize: '300% 300%',
                animation: 'gradient-shift 4s ease infinite',
                boxShadow: '0 0 40px var(--color-glow-primary), 0 0 80px var(--color-glow-secondary)',
              }}
            >
              <div className="overflow-hidden rounded-full">
                <Image
                  src="/assets/Profile.jpeg"
                  alt="Kaif Islam profile photo"
                  width={320}
                  height={320}
                  priority
                  className="h-[320px] w-[320px] rounded-full object-cover object-top"
                />
              </div>
            </motion.div>
          </motion.div>
        </section>

        <section className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { value: `${projects.length}+`, label: "Shipped Projects" },
            { value: `${certifications.length}`, label: "Verified Certifications" },
            { value: "650+", label: "DSA Problems Solved" },
            { value: "FDE", label: "Forward Deployed Engineer" }
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="glass-card spotlight-card rounded-2xl px-5 py-4 text-center"
            >
              <p className="gradient-text text-2xl font-extrabold tabular-nums sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs font-medium text-white/65">{stat.label}</p>
            </motion.div>
          ))}
        </section>

        <motion.section
          id="about"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.55 }}
          whileHover={hoverPanelLift}
          className="glass-card spotlight-card mt-24 scroll-mt-24 rounded-3xl p-6 transition-all duration-300"
        >
          <h2 className="mb-3 text-2xl font-bold"><span className="gradient-text">About Me</span></h2>
          <p className="max-w-4xl text-white/80 leading-relaxed">{activeProfile.about}</p>
        </motion.section>

        <motion.section
          id="skills"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.55 }}
          whileHover={hoverPanelLift}
          className="glass-card mt-10 scroll-mt-24 rounded-3xl p-6 transition-all duration-300"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold"><span className="gradient-text">Skills</span></h2>
              <p className="mt-1 text-xs text-white/60">Hover or click any skill to see how it solves real-world problems.</p>
            </div>
            <p className="rounded-full border border-[var(--color-accent-primary)]/20 bg-[var(--color-accent-primary)]/10 px-3 py-1 text-xs uppercase tracking-wider" style={{ color: 'var(--color-accent-primary)' }}>{activeProfile.focusLabel}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {activeSkills.map((group) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                whileHover={hoverCardFlex}
                className="glass-card spotlight-card rounded-2xl p-4"
              >
                <p className="mb-3 text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-primary)' }}>{group.category}</p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const isActive = activeSkill?.name === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onMouseEnter={(e) => {
                          const pos = getSkillCardPos(e.currentTarget);
                          setActiveSkill({ name: item, category: group.category, ...pos });
                        }}
                        onMouseLeave={() => setActiveSkill((curr) => (curr?.name === item ? null : curr))}
                        onClick={(e) => {
                          e.stopPropagation();
                          const pos = getSkillCardPos(e.currentTarget);
                          setActiveSkill((curr) =>
                            curr?.name === item ? null : { name: item, category: group.category, ...pos }
                          );
                        }}
                        className={cn(
                          "rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-150 hover:-translate-y-0.5",
                          isActive
                            ? "border-[var(--color-accent-primary)] bg-[var(--color-accent-primary)] text-white shadow-glow-accent"
                            : "border-white/15 bg-white/[0.06] text-white/85 hover:border-[var(--color-accent-primary)]/45 hover:bg-[var(--color-accent-primary)]/10 hover:text-white"
                        )}
                        style={isActive ? { color: "#ffffff" } : undefined}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <AnimatePresence>
          {activeSkill ? (
            <motion.aside
              key={activeSkill.name}
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.96 }}
              transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card pointer-events-auto fixed z-[60] w-[min(360px,calc(100%-2rem))] rounded-2xl p-4 text-left shadow-glow-theme"
              style={{
                left: activeSkill.x,
                top: activeSkill.y,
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
                    {activeSkill.category}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-white">{activeSkill.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSkill(null)}
                  aria-label="Close skill details"
                  className="rounded-lg border border-[var(--color-border-subtle)] p-1 text-white/60 transition hover:text-white"
                >
                  <X size={13} />
                </button>
              </div>
              {SKILL_INSIGHTS[activeSkill.name] ? (
                <div className="mt-2.5 space-y-2 text-xs leading-relaxed">
                  <p className="text-white/80">
                    <span className="font-semibold text-white">What it is: </span>
                    {SKILL_INSIGHTS[activeSkill.name].what}
                  </p>
                  <p
                    className="border-l-2 pl-2.5 text-white/85"
                    style={{ borderColor: "var(--color-accent-primary)" }}
                  >
                    <span className="font-semibold" style={{ color: "var(--color-accent-primary)" }}>
                      Business impact:{" "}
                    </span>
                    {SKILL_INSIGHTS[activeSkill.name].impact}
                  </p>
                </div>
              ) : (
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  Core hands-on capability in <span className="font-semibold text-white">{activeSkill.category}</span> applied across production software, AI engineering, and analytics projects.
                </p>
              )}
            </motion.aside>
          ) : null}
        </AnimatePresence>

        <motion.section
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.6 }}
          className="relative mt-16 overflow-hidden rounded-3xl p-[1.5px] shadow-glow-theme"
          style={{ background: 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary), var(--color-accent-tertiary))', backgroundSize: '200% auto', animation: 'gradient-shift 5s ease infinite' }}
        >
          <div className="banner-inner rounded-[calc(1.5rem-1.5px)] bg-[#0a1623]/92 px-5 py-6 backdrop-blur-xl sm:px-8 sm:py-8">
            <p className="gradient-text text-center text-sm font-semibold tracking-wide sm:text-base">
              {aiStackWorkflow.banner}
            </p>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.55 }}
          className="mt-14"
        >
          <div className="mb-10 max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl"><span className="gradient-text">{aiStackWorkflow.sectionTitle}</span></h2>
            <p className="mt-3 text-base leading-relaxed text-white/75 sm:text-lg">{aiStackWorkflow.sectionLead}</p>
          </div>

          <div className="space-y-16">
            {aiStackWorkflow.categories.map((category, catIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: catIndex * 0.04 }}
              >
                <div className="mb-5">
                  <h3 className="text-xl font-bold sm:text-2xl" style={{ color: 'var(--color-accent-primary)' }}>{category.title}</h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/70 sm:text-base">{category.description}</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {category.tools.map((tool, i) => {
                    const Icon = AI_STACK_ICONS[tool.icon];
                    const detail = AI_TOOL_DETAILS[tool.name];
                    const isFlipped = flippedTool === tool.name;
                    return (
                      <motion.div
                        key={tool.name}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: i * 0.04 }}
                        onClick={() => setFlippedTool((curr) => (curr === tool.name ? null : tool.name))}
                        className={cn("flip-card min-h-[205px] cursor-pointer select-none", isFlipped && "is-flipped")}
                        role="button"
                        tabIndex={0}
                        aria-label={`${tool.name} details — hover or click to flip`}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setFlippedTool((curr) => (curr === tool.name ? null : tool.name));
                          }
                        }}
                      >
                        <div className="flip-card-inner">
                          {/* Front face */}
                          <article className="flip-card-face glass-card flex h-full flex-col justify-between rounded-2xl p-5">
                            <div className="flex gap-4">
                              <div
                                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ring-white/15"
                                style={{
                                  background: "linear-gradient(135deg, var(--color-glow-primary), var(--color-glow-secondary))",
                                  color: "var(--color-accent-primary)"
                                }}
                              >
                                <Icon size={22} strokeWidth={1.75} />
                              </div>
                              <div className="min-w-0 flex-1">
                                <h4 className="font-semibold text-white">{tool.name}</h4>
                                <p className="mt-1.5 text-sm leading-snug text-white/65">{tool.purpose}</p>
                              </div>
                            </div>
                            <p
                              className="mt-4 flex items-center justify-between border-t border-[var(--color-border-subtle)] pt-3 text-[11px] font-medium"
                              style={{ color: "var(--color-accent-primary)" }}
                            >
                              <span>Hover or click to explore</span>
                              <ArrowRight size={13} />
                            </p>
                          </article>

                          {/* Back face */}
                          <article
                            className="flip-card-face flip-card-back glass-card flex h-full flex-col justify-between rounded-2xl p-5"
                            style={{ borderColor: "var(--color-border-hover)" }}
                          >
                            <div className="space-y-2 text-xs leading-relaxed">
                              <h4 className="text-sm font-bold" style={{ color: "var(--color-accent-primary)" }}>
                                {tool.name}
                              </h4>
                              {detail ? (
                                <>
                                  <p className="text-white/80">
                                    <span className="font-semibold text-white">What: </span>
                                    {detail.what}
                                  </p>
                                  <p className="text-white/75">
                                    <span className="font-semibold text-white">Where: </span>
                                    {detail.where}
                                  </p>
                                  <p className="border-l-2 pl-2.5 text-white/85" style={{ borderColor: "var(--color-accent-primary)" }}>
                                    <span className="font-semibold" style={{ color: "var(--color-accent-primary)" }}>Solves: </span>
                                    {detail.businessProblem}
                                  </p>
                                </>
                              ) : (
                                <p className="text-white/75">{tool.purpose}</p>
                              )}
                            </div>
                          </article>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="glass-card mt-16 rounded-3xl p-6 sm:p-8"
          >
            <h3 className="text-xl font-bold sm:text-2xl">{aiStackWorkflow.howIUse.title}</h3>
            <ul className="mt-5 space-y-3">
              {aiStackWorkflow.howIUse.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-white/75 sm:text-base">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary))', boxShadow: '0 0 12px var(--color-glow-primary)' }} />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.55 }}
          className="mt-20"
        >
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl"><span className="gradient-text">{uiUxDesign.sectionTitle}</span></h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">{uiUxDesign.subtext}</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {uiUxDesign.tools.map((tool, i) => {
              const Icon = UI_UX_ICONS[tool.icon];
              return (
                <motion.article
                  key={tool.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  whileHover={hoverCardFlex}
                  className="glass-card spotlight-card group relative overflow-hidden rounded-2xl p-6"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(ellipse 80% 70% at 0% 0%, var(--color-glow-secondary), transparent 50%), radial-gradient(ellipse 70% 60% at 100% 100%, var(--color-glow-primary), transparent 50%)"
                    }}
                  />
                  <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ring-white/15 transition-all duration-300 group-hover:scale-110" style={{ background: 'linear-gradient(135deg, var(--color-glow-secondary), var(--color-glow-primary))', color: 'var(--color-accent-primary)' }}>
                      <Icon size={22} strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-semibold text-white">{tool.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/65">{tool.summary}</p>
                      <p className="mt-3 border-l-2 pl-3 text-sm font-medium leading-snug text-white/80" style={{ borderColor: 'var(--color-accent-primary)' }}>
                        {tool.useCase}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="glass-card mt-10 rounded-2xl px-5 py-5 sm:px-6 sm:py-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{uiUxDesign.designPhilosophy.title}</p>
            <ul className="mt-4 flex flex-wrap gap-2 sm:gap-3">
              {uiUxDesign.designPhilosophy.points.map((point) => (
                <li
                  key={point}
                  className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-white/85 sm:text-sm"
                >
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.section>

        <section id="projects" className="mt-24 scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold"><span className="gradient-text">Projects</span></h2>
            <div className="flex flex-wrap gap-1.5 rounded-full border border-white/15 bg-black/30 p-1">
              {[
                { key: "all" as const, label: `All (${projects.length})` },
                { key: "ai" as const, label: `AI & ML (${aiProjectCount})` },
                { key: "software" as const, label: `Software + AI (${softwareProjectCount})` }
              ].map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => setProjectFilter(chip.key)}
                  className={cn(
                    "rounded-full px-3.5 py-1 text-xs font-semibold transition-all duration-200",
                    projectFilter === chip.key
                      ? "btn-accent bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-black shadow-glow-accent"
                      : "text-white/60 hover:text-white"
                  )}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={`${project.title}-${view}`}
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.97 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: index * 0.04, duration: 0.35 }}
                  whileHover={hoverCardFlex}
                  className="glass-card spotlight-card group rounded-2xl p-5"
                >
                  <motion.p
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="mb-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-all duration-300"
                    style={{
                      background: 'var(--color-glow-primary)',
                      color: 'var(--color-accent-primary)',
                      border: '1px solid var(--color-border-subtle)',
                    }}
                  >
                    {project.type === "ai" ? "AI & ML" : "Software + AI"}
                  </motion.p>
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className="mt-2 text-sm text-white/75">{project.description}</p>
                  <p className="mt-3 text-xs text-cyan-200/85">{project.stack}</p>
                  {project.github ? (
                    <div className="mt-4 flex gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="link-animated inline-flex items-center gap-2 text-sm text-white/75 transition-all duration-300 hover:text-white"
                      >
                        <Globe size={14} className="transition-transform duration-300 group-hover:scale-110" style={{ color: 'var(--color-accent-primary)' }} /> GitHub
                      </a>
                    </div>
                  ) : null}
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </section>

        <section className="mt-24">
          <h2 className="mb-6 text-2xl font-bold"><span className="gradient-text">Coding Profiles</span></h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {codingProfiles.map((profile, index) => (
              <motion.article
                key={profile.platform}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={hoverCardFlex}
                className={cn(
                  "glass-card spotlight-card group rounded-2xl p-5",
                  profile.border
                )}
              >
                <div className={cn("profile-pill mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-3 py-1 text-xs font-medium text-white/90", profile.accent)}>
                  <span className="profile-pill-logo inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/30 bg-black/30 text-[10px] font-semibold">
                    {profile.logo}
                  </span>
                  {profile.platform}
                </div>
                <p className="text-sm text-white/65">{profile.label}</p>
                <h3 className="mt-1 text-lg font-semibold">@{profile.username}</h3>
                <p className="mt-3 inline-flex rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs text-cyan-200/90">
                  {profile.stat}
                </p>
                <Link
                  href={profile.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm text-white/90 transition group-hover:text-neon"
                >
                  Open Profile <ExternalLink size={14} />
                </Link>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mt-24">
          <h2 className="mb-6 text-2xl font-bold"><span className="gradient-text">Certifications</span></h2>
          <div className="grid gap-4 md:grid-cols-2">
            {certifications.map((certificate) => (
              <motion.article
                key={certificate.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={hoverCardFlex}
                className="glass-card spotlight-card glow-border rounded-2xl p-5"
              >
                <p className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wider" style={{ color: 'var(--color-accent-primary)' }}>
                  <Award size={14} className="icon-glow" /> {certificate.date}
                </p>
                <h3 className="text-base font-semibold">{certificate.title}</h3>
                <p className="mt-1 text-sm text-white/70">{certificate.issuer}</p>
                {certificate.link ? (
                  <a
                    href={certificate.link}
                    target="_blank"
                    rel="noreferrer"
                    className="link-animated mt-4 inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-white"
                  >
                    <Globe size={14} style={{ color: 'var(--color-accent-primary)' }} /> View Certificate
                  </a>
                ) : null}
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="mt-24 scroll-mt-24">
          <h2 className="mb-6 text-2xl font-bold"><span className="gradient-text">Experience &amp; Education</span></h2>
          <div className="space-y-4">
            {timeline.map((item) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={hoverCardFlex}
                className="glass-card glow-border spotlight-card rounded-2xl p-5"
              >
                <p className="flex items-center gap-2 text-xs uppercase tracking-wide" style={{ color: 'var(--color-accent-primary)' }}>
                  {item.title.toLowerCase().includes("b.tech") ? <GraduationCap size={14} /> : <Briefcase size={14} />}
                  {item.date}
                </p>
                <h3 className="mt-2 text-base font-semibold">{item.title}</h3>
                <p className="text-sm text-white/65">{item.org}</p>
                {item.detail ? <p className="mt-2 text-sm text-white/75">{item.detail}</p> : null}
              </motion.article>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-14 scroll-mt-24 pb-12">
          <motion.div
            whileHover={hoverPanelLift}
            className="glass-shine glass-card spotlight-card rounded-3xl p-6 transition-all duration-300 sm:p-8"
          >
            <h2 className="mb-4 text-2xl font-bold"><span className="gradient-text">Let&apos;s Build Something Exceptional</span></h2>
            <p className="mb-5 text-sm text-white/75">
              Open to opportunities in Software Engineering, Applied AI Engineering, Full-Stack Development, AI Product Engineering, and Forward Deployed Engineering.
            </p>
            <div className="space-y-3 text-sm">
              <p className="flex items-center gap-2 text-white/80">
                <MapPin size={16} style={{ color: 'var(--color-accent-primary)' }} /> {personalInfo.location}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a href={`mailto:${personalInfo.email}`} className="link-animated flex items-center gap-2 text-white/80 transition-colors duration-300 hover:text-white">
                  <Mail size={16} style={{ color: 'var(--color-accent-primary)' }} /> {personalInfo.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-surface-base)] px-2.5 py-1 text-[11px] font-medium text-white/75 transition-all duration-150 hover:border-[var(--color-border-hover)] hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={12} className="text-emerald-500" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={12} style={{ color: "var(--color-accent-primary)" }} /> Copy
                    </>
                  )}
                </button>
              </div>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="link-animated flex items-center gap-2 text-white/80 transition-colors duration-300 hover:text-white">
                <Globe size={16} style={{ color: 'var(--color-accent-primary)' }} /> LinkedIn
              </a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="link-animated flex items-center gap-2 text-white/80 transition-colors duration-300 hover:text-white">
                <Globe size={16} style={{ color: 'var(--color-accent-primary)' }} /> GitHub
              </a>
              <a href={`tel:${personalInfo.phone}`} className="link-animated flex items-center gap-2 text-white/80 transition-colors duration-300 hover:text-white">
                <Phone size={16} style={{ color: 'var(--color-accent-primary)' }} /> {personalInfo.phone}
              </a>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/resumes/KaifIslam_AIEngineerResume.pdf"
                target="_blank"
                rel="noreferrer"
                download
                className="btn-accent inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:scale-[1.02] hover:shadow-glow-theme"
                style={{ background: 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary), var(--color-accent-tertiary))', backgroundSize: '200% auto', animation: 'gradient-shift 4s ease infinite' }}
              >
                Resume
                <Download size={15} />
              </a>
            </div>
          </motion.div>
        </section>

        <footer className="flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-8 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {personalInfo.name} · {personalInfo.location}</p>
          <div className="flex items-center gap-5">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="link-animated transition-colors hover:text-white">GitHub</a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="link-animated transition-colors hover:text-white">LinkedIn</a>
            <a href={`mailto:${personalInfo.email}`} className="link-animated transition-colors hover:text-white">Email</a>
          </div>
        </footer>
      </section>

      <AnimatePresence>
        {showTop ? (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={`Back to top (${scrollPercent}% read)`}
            className="glass-nav fixed bottom-6 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full shadow-glow-theme transition-transform duration-150 hover:scale-110"
            style={{ color: "var(--color-accent-primary)" }}
          >
            <svg className="pointer-events-none absolute inset-0 h-12 w-12 -rotate-90" viewBox="0 0 48 48">
              <circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="var(--color-border-subtle)"
                strokeWidth="2.5"
              />
              <circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="var(--color-accent-primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={125.66}
                strokeDashoffset={125.66 - (125.66 * scrollPercent) / 100}
              />
            </svg>
            <ArrowUp size={16} />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
