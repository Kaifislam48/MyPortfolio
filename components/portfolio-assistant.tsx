"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { certifications, personalInfo, projects, skills, timeline } from "@/constants/data";
import { SKILL_INSIGHTS } from "@/constants/skill-insights";
import { AI_TOOL_DETAILS } from "@/constants/tool-details";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
}

const QUICK_PROMPTS = [
  "What AI projects has Kaif built?",
  "Tell me about RenewGuard",
  "Core skills & AI stack",
  "Certifications & education",
  "How to contact Kaif?"
];

function answerQuestion(raw: string): string {
  const q = raw.trim().toLowerCase();

  if (!q) {
    return "Ask me anything about Kaif's projects, AI skills, certifications, education, or how to get in touch!";
  }

  // Direct match on a project name
  for (const project of projects) {
    if (q.includes(project.title.toLowerCase()) || (project.title === "DukaanOS AI" && q.includes("dukaan")) || (project.title === "TravelPulse Analytics" && q.includes("travelpulse"))) {
      const linkLine = project.github ? `\nGitHub: ${project.github}` : "";
      return `${project.title} (${project.type === "ai" ? "AI & ML" : "Software + AI"})\n${project.description}\nTech Stack: ${project.stack}${linkLine}`;
    }
  }

  // Direct match on an AI tool detail
  for (const [toolName, detail] of Object.entries(AI_TOOL_DETAILS)) {
    if (q.includes(toolName.toLowerCase().split(" ")[0]) && toolName.length > 3) {
      return `${toolName}\n• What: ${detail.what}\n• Where it helps: ${detail.where}\n• Business impact: ${detail.businessProblem}`;
    }
  }

  // Direct match on a skill insight
  for (const [skillName, insight] of Object.entries(SKILL_INSIGHTS)) {
    if (q.includes(skillName.toLowerCase()) || (skillName.includes("RAG") && q.includes("rag")) || (skillName.includes("MCP") && q.includes("mcp")) || (skillName.includes("A2A") && q.includes("a2a")) || (skillName.includes("SLMs") && q.includes("slm"))) {
      return `${skillName}\n• What it is: ${insight.what}\n• Business impact: ${insight.impact}`;
    }
  }

  // Contact / hire / resume / location
  if (/(contact|email|phone|hire|reach|call|linkedin|github|resume|cv|location|where|bengaluru|bangalore|role|opportunity|job|fde)/.test(q)) {
    return `Kaif Islam is based in ${personalInfo.location} and open to Software Engineering, Applied AI, Full-Stack, AI Product, and Forward Deployed Engineering roles.\n• Email: ${personalInfo.email}\n• Phone: +91 ${personalInfo.phone}\n• LinkedIn: ${personalInfo.linkedin}\n• GitHub: ${personalInfo.github}\n• Resume: Click the "Resume" button in the hero or contact section.`;
  }

  // Projects overview
  if (/(project|build|built|portfolio|work|app|platform|demo)/.test(q)) {
    const list = projects.map((p) => `• ${p.title} — ${p.stack}`).join("\n");
    return `Kaif has shipped ${projects.length} featured projects:\n${list}\n\nAsk about any project name for a deeper breakdown and GitHub link.`;
  }

  // Certifications
  if (/(cert|microsoft|azure|oracle|ibm|docker|nptel|coursera)/.test(q)) {
    const top = certifications
      .slice(0, 6)
      .map((c) => `• ${c.title} (${c.issuer}, ${c.date})`)
      .join("\n");
    return `Kaif holds ${certifications.length} certifications, including:\n${top}\n\nAsk me about any skill or project to see how he applies them.`;
  }

  // Education / experience / background / dsa
  if (/(edu|college|university|lpu|degree|b\.?tech|exp|intern|deloitte|geeksforgeeks|gfg|dsa|leetcode|about|who)/.test(q)) {
    const exp = timeline.map((t) => `• ${t.title} — ${t.org} (${t.date})`).join("\n");
    return `${personalInfo.name} is a Software Engineer specializing in AI, Generative AI, and Full-Stack Development (${personalInfo.location}).\n${exp}\n\nHighlights: 500+ GeeksforGeeks and 150+ LeetCode problems solved.`;
  }

  // Skills overview
  if (/(skill|stack|tech|language|framework|cloud|tool|python|react|azure|devops)/.test(q)) {
    const summary = skills
      .slice(0, 5)
      .map((s) => `• ${s.category}: ${s.items.slice(0, 6).join(", ")}`)
      .join("\n");
    return `Kaif's core stack spans AI, full-stack, system design, and cloud:\n${summary}\n\nTry asking about a specific skill like RAG, MCP, LangGraph, FastAPI, or System Design.`;
  }

  // Greeting
  if (/^(hi|hello|hey|yo|good\s)/.test(q)) {
    return `Hi! I'm Kaif's portfolio assistant. Ask me about his AI projects (RenewGuard, DukaanOS AI, TravelPulse Analytics), skills, certifications, or how to contact him.`;
  }

  return `I'm grounded strictly in Kaif's portfolio data. Try asking about:\n• Projects (RenewGuard, DukaanOS AI, TravelPulse Analytics, InterviewIQ)\n• Skills (RAG, MCP, Agentic AI, LangGraph, FastAPI, System Design)\n• Certifications & education\n• Contact details or target roles`;
}

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! I'm Kaif's portfolio assistant. Ask me about his AI projects, skills, certifications, or availability."
    }
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: "user", text: trimmed };
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      text: answerQuestion(trimmed)
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div style={{ position: "fixed", bottom: 80, right: 24, zIndex: 990 }}>
      <AnimatePresence>
        {open ? (
          <motion.section
            initial={{ opacity: 0, y: 14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Ask Kaif AI assistant"
            className="glass-card mb-3 flex h-[430px] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl shadow-glow-theme-lg"
            style={{
              background: "var(--color-surface-card)",
              borderColor: "var(--color-border-hover)"
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between border-b px-4 py-3"
              style={{ borderColor: "var(--color-border-subtle)" }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-xl"
                  style={{
                    background: "linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-tertiary))",
                    color: "#ffffff"
                  }}
                >
                  <Bot size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold" style={{ color: "var(--color-text-primary)" }}>
                    Ask Kaif AI
                  </p>
                  <p className="flex items-center gap-1 text-[10px]" style={{ color: "var(--color-text-secondary)" }}>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Grounded in portfolio data
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="rounded-lg border p-1 transition"
                style={{
                  borderColor: "var(--color-border-subtle)",
                  color: "var(--color-text-secondary)"
                }}
              >
                <X size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-xs leading-relaxed">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <p
                    className="max-w-[86%] whitespace-pre-line rounded-2xl px-3.5 py-2.5"
                    style={
                      msg.role === "user"
                        ? {
                            background: "linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary))",
                            color: "#ffffff"
                          }
                        : {
                            background: "var(--color-surface-base)",
                            color: "var(--color-text-primary)",
                            border: "1px solid var(--color-border-subtle)"
                          }
                    }
                  >
                    {msg.text}
                  </p>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick prompts */}
            <div
              className="flex gap-1.5 overflow-x-auto border-t px-3 py-2"
              style={{ borderColor: "var(--color-border-subtle)" }}
            >
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-medium transition hover:border-[var(--color-border-hover)]"
                  style={{
                    borderColor: "var(--color-border-subtle)",
                    background: "var(--color-surface-base)",
                    color: "var(--color-text-primary)"
                  }}
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t px-3 py-2.5"
              style={{ borderColor: "var(--color-border-subtle)" }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, contact..."
                className="w-full bg-transparent text-xs focus:outline-none"
                style={{ color: "var(--color-text-primary)" }}
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition hover:scale-105"
                style={{
                  background: "var(--color-accent-primary)",
                  color: "#ffffff"
                }}
              >
                <Send size={13} />
              </button>
            </form>
          </motion.section>
        ) : null}
      </AnimatePresence>

      <div className="flex justify-end">
        <motion.button
          type="button"
          onClick={() => setOpen((curr) => !curr)}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Ask Kaif AI assistant"
          className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-xs font-semibold shadow-glow-theme transition"
          style={{
            background: "linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary))",
            color: "#ffffff"
          }}
        >
          {open ? <X size={15} /> : <Sparkles size={15} />}
          <span>{open ? "Close" : "Ask AI"}</span>
        </motion.button>
      </div>
    </div>
  );
}
