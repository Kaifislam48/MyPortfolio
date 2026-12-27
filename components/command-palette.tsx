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
  href?: string;
  scrollToId?: string;
  onAction?: () => void;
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
        href: "/resumes/KaifIslam_AIEngineerResume.pdf"
      },
      {
        id: "action-copy-email",
        label: "Copy Email Address",
        group: "Actions",
        subtitle: personalInfo.email,
        icon: "action",
        onAction: onCopyEmail
      },
      {
        id: "action-view-ai",
        label: "Switch to AI Engineer View",
        group: "Actions",
        subtitle: "Prioritize AI, RAG, Agents & MCP",
        icon: "action",
        onAction: () => {
          onSwitchView("ai");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      },
      {
        id: "action-view-software",
        label: "Switch to Software Engineer View",
        group: "Actions",
        subtitle: "Prioritize Full-Stack, APIs & Cloud",
        icon: "action",
        onAction: () => {
          onSwitchView("software");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      },
      {
        id: "action-github",
        label: "Open GitHub Profile",
        group: "Actions",
        subtitle: "github.com/Kaifislam48",
        icon: "action",
        href: personalInfo.github
      },
      {
        id: "action-linkedin",
        label: "Open LinkedIn Profile",
        group: "Actions",
        subtitle: "linkedin.com/in/kaifislam49",
        icon: "action",
        href: personalInfo.linkedin
      }
    ];

    const nav: PaletteItem[] = [
      { id: "nav-about", label: "About Me", group: "Navigate", subtitle: "Jump to bio section", icon: "nav", scrollToId: "about" },
      { id: "nav-skills", label: "Skills", group: "Navigate", subtitle: "Interactive technical skills", icon: "nav", scrollToId: "skills" },
      { id: "nav-projects", label: "Projects", group: "Navigate", subtitle: "AI, Full-Stack & BI showcase", icon: "nav", scrollToId: "projects" },
      { id: "nav-experience", label: "Experience & Education", group: "Navigate", subtitle: "Career timeline & degree", icon: "nav", scrollToId: "experience" },
      { id: "nav-contact", label: "Contact", group: "Navigate", subtitle: "Get in touch · Bengaluru, India", icon: "nav", scrollToId: "contact" }
    ];

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `project-${p.title}`,
      label: p.title,
      group: "Projects",
      subtitle: p.stack,
      icon: "project",
      href: p.github || undefined,
      scrollToId: p.github ? undefined : "projects"
    }));

    const skillItems: PaletteItem[] = skills.flatMap((group) =>
      group.items.map((item) => ({
        id: `skill-${group.category}-${item}`,
        label: item,
        group: "Skills",
        subtitle: SKILL_INSIGHTS[item]?.impact ?? group.category,
        icon: "skill",
        scrollToId: "skills"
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

  const executeItem = (item: PaletteItem) => {
    onClose();
    if (item.href) {
      const a = document.createElement("a");
      a.href = item.href;
      a.target = "_blank";
      a.rel = "noreferrer";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }
    if (item.scrollToId) {
      const targetId = item.scrollToId;
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return;
    }
    if (item.onAction) {
      item.onAction();
    }
  };

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setSelectedIndex(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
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
        executeItem(filtered[selectedIndex]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
          className="fixed inset-0 z-[120] flex items-start justify-center bg-black/40 px-4 pt-[12vh] backdrop-blur-sm"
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
            style={{
              borderColor: "var(--color-border-hover)",
              background: "var(--color-surface-card)"
            }}
          >
            <div
              className="flex items-center gap-3 border-b px-4 py-3.5"
              style={{ borderColor: "var(--color-border-subtle)" }}
            >
              <Search size={17} style={{ color: "var(--color-accent-primary)" }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, skills, actions, or jump to a section..."
                className="w-full bg-transparent text-sm focus:outline-none"
                style={{ color: "var(--color-text-primary)" }}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg border p-1 transition hover:opacity-100"
                style={{
                  borderColor: "var(--color-border-subtle)",
                  color: "var(--color-text-secondary)"
                }}
              >
                <X size={14} />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p
                  className="px-4 py-10 text-center text-sm"
                  style={{ color: "var(--color-text-secondary)" }}
                >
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
                          onClick={(e) => {
                            e.stopPropagation();
                            executeItem(item);
                          }}
                          className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors"
                          style={{
                            background: isSelected ? "var(--color-glow-primary)" : "transparent"
                          }}
                        >
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
                            style={{
                              borderColor: "var(--color-border-subtle)",
                              color: isSelected ? "var(--color-accent-primary)" : "var(--color-text-secondary)",
                              background: "var(--color-surface-base)"
                            }}
                          >
                            {renderIcon(item)}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p
                              className="truncate text-sm font-medium"
                              style={{ color: "var(--color-text-primary)" }}
                            >
                              {item.label}
                            </p>
                            <p
                              className="truncate text-xs"
                              style={{ color: "var(--color-text-secondary)" }}
                            >
                              {item.subtitle}
                            </p>
                          </div>
                          <span
                            className="hidden rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider sm:inline-block"
                            style={{
                              borderColor: "var(--color-border-subtle)",
                              color: "var(--color-text-secondary)",
                              background: "var(--color-surface-base)"
                            }}
                          >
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

            <div
              className="flex items-center justify-between border-t px-4 py-2 text-[11px]"
              style={{
                borderColor: "var(--color-border-subtle)",
                color: "var(--color-text-secondary)"
              }}
            >
              <span>Use ↑ ↓ to navigate · Enter to select</span>
              <span
                className="rounded border px-1.5 py-0.5 font-mono text-[10px]"
                style={{ borderColor: "var(--color-border-subtle)" }}
              >
                Esc
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
