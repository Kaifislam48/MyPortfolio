"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  Hash,
  Search,
  Sparkles,
  UserCheck,
  X
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { personalInfo, projects, skills, type PortfolioView } from "@/constants/data";
import { SKILL_INSIGHTS } from "@/constants/skill-insights";

interface PaletteItem {
  id: string;
  label: string;
  group: "Actions" | "Navigate" | "Projects" | "Skills";
  subtitle: string;
  icon: "action" | "nav" | "project" | "skill";
  onSelect: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onSwitchView,
  onCopyEmail
}: {
  open: boolean;
  onClose: () => void;
  onSwitchView: (view: PortfolioView) => void;
  onCopyEmail: () => void;
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const actions: PaletteItem[] = [
      {
        id: "action-resume",
        label: "Open Resume PDF",
        group: "Actions",
        subtitle: "KaifIslam_AIEngineerResume.pdf",
        icon: "action",
        onSelect: () => window.open("/resumes/KaifIslam_AIEngineerResume.pdf", "_blank", "noreferrer")
      },
      {
        id: "action-copy-email",
        label: "Copy Email Address",
        group: "Actions",
        subtitle: personalInfo.email,
        icon: "action",
        onSelect: onCopyEmail
      },
      {
        id: "action-view-ai",
        label: "Switch to AI Engineer View",
        group: "Actions",
        subtitle: "Prioritize AI, RAG, Agents & MCP",
        icon: "action",
        onSelect: () => onSwitchView("ai")
      },
      {
        id: "action-view-software",
        label: "Switch to Software Engineer View",
        group: "Actions",
        subtitle: "Prioritize Full-Stack, APIs & Cloud",
        icon: "action",
        onSelect: () => onSwitchView("software")
      },
      {
        id: "action-github",
        label: "Open GitHub Profile",
        group: "Actions",
        subtitle: "github.com/Kaifislam48",
        icon: "action",
        onSelect: () => window.open(personalInfo.github, "_blank", "noreferrer")
      },
      {
        id: "action-linkedin",
        label: "Open LinkedIn Profile",
        group: "Actions",
        subtitle: "linkedin.com/in/kaifislam49",
        icon: "action",
        onSelect: () => window.open(personalInfo.linkedin, "_blank", "noreferrer")
      }
    ];

    const nav: PaletteItem[] = [
      { id: "nav-about", label: "About Me", group: "Navigate", subtitle: "Jump to bio section", icon: "nav", onSelect: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-skills", label: "Skills", group: "Navigate", subtitle: "Interactive technical skills", icon: "nav", onSelect: () => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-projects", label: "Projects", group: "Navigate", subtitle: "AI, Full-Stack & BI showcase", icon: "nav", onSelect: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-experience", label: "Experience & Education", group: "Navigate", subtitle: "Career timeline & degree", icon: "nav", onSelect: () => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-contact", label: "Contact", group: "Navigate", subtitle: "Get in touch · Bengaluru, India", icon: "nav", onSelect: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) }
    ];

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `project-${p.title}`,
      label: p.title,
      group: "Projects",
      subtitle: p.stack,
      icon: "project",
      onSelect: () => {
        if (p.github) {
          window.open(p.github, "_blank", "noreferrer");
        } else {
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        }
      }
    }));

    const skillItems: PaletteItem[] = skills.flatMap((group) =>
      group.items.map((item) => ({
        id: `skill-${group.category}-${item}`,
        label: item,
        group: "Skills",
        subtitle: SKILL_INSIGHTS[item]?.impact ?? group.category,
        icon: "skill",
        onSelect: () => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })
      }))
    );

    return [...actions, ...nav, ...projectItems, ...skillItems];
  }, [onCopyEmail, onSwitchView]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 12);
    return items
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((idx) => (filtered.length ? (idx + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((idx) => (filtered.length ? (idx - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].onSelect();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, filtered, selectedIndex, onClose]);

  const renderIcon = (item: PaletteItem) => {
    if (item.id === "action-resume") return <Download size={15} />;
    if (item.id === "action-copy-email") return <Copy size={15} />;
    if (item.id.startsWith("action-view-")) return <UserCheck size={15} />;
    if (item.id === "action-github" || item.id === "action-linkedin") return <ExternalLink size={15} />;
    if (item.icon === "nav") return <Hash size={15} />;
    if (item.icon === "project") return <FolderGit2 size={15} />;
    return <Sparkles size={15} />;
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-start justify-center bg-black/35 px-4 pt-[12vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card w-full max-w-xl overflow-hidden rounded-2xl shadow-glow-theme-lg"
            style={{ borderColor: "var(--color-border-hover)" }}
          >
            <div className="flex items-center gap-3 border-b border-[var(--color-border-subtle)] px-4 py-3.5">
              <Search size={17} style={{ color: "var(--color-accent-primary)" }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, skills, actions, or jump to a section..."
                className="w-full bg-transparent text-sm text-white placeholder:text-white/50 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg border border-[var(--color-border-subtle)] p-1 text-white/60 transition hover:text-white"
              >
                <X size={14} />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-10 text-center text-sm text-white/60">
                  No matches found for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={() => {
                            item.onSelect();
                            onClose();
                          }}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors"
                          style={{
                            background: isSelected ? "var(--color-glow-primary)" : "transparent"
                          }}
                        >
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border-subtle)]"
                            style={{
                              color: isSelected ? "var(--color-accent-primary)" : "var(--color-text-secondary)",
                              background: "var(--color-surface-base)"
                            }}
                          >
                            {renderIcon(item)}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-white">{item.label}</p>
                            <p className="truncate text-xs text-white/60">{item.subtitle}</p>
                          </div>
                          <span className="hidden rounded-full border border-[var(--color-border-subtle)] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/55 sm:inline-block">
                            {item.group}
                          </span>
                          {isSelected ? (
                            <ArrowRight size={14} style={{ color: "var(--color-accent-primary)" }} />
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--color-border-subtle)] px-4 py-2 text-[11px] text-white/55">
              <span>Use ↑ ↓ to navigate · Enter to select</span>
              <span className="rounded border border-[var(--color-border-subtle)] px-1.5 py-0.5 font-mono text-[10px]">
                Esc
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
