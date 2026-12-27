export interface ToolDetail {
  what: string;
  where: string;
  businessProblem: string;
}

export const AI_TOOL_DETAILS: Record<string, ToolDetail> = {
  "ChatGPT": {
    what: "Versatile frontier LLM supporting reasoning, coding, analysis, and multimodal conversations.",
    where: "Prototyping, debugging, writing specs, customer support automation, and data synthesis.",
    businessProblem: "Cuts hours of repetitive drafting, triage, and research down to minutes so teams ship faster."
  },
  "Claude AI": {
    what: "Long-context reasoning LLM built for structured outputs, deep document analysis, and tool use (MCP).",
    where: "Contract review, code architecture audits, policy Q&A, and agentic workflows.",
    businessProblem: "Extracts accurate risks and insights from massive documents that overwhelm manual review."
  },
  "Google Gemini": {
    what: "Native multimodal AI model processing text, code, images, audio, and video together.",
    where: "Resume evaluation, mock interview grading, visual QA, and high-throughput API tasks.",
    businessProblem: "Automates evaluation and multimodal understanding in products like InterviewIQ."
  },
  "DeepSeek AI / DeepSeek-R1": {
    what: "Open-weights reasoning model engineered for strong math, logic, and coding at low cost.",
    where: "Cost-sensitive inference, internal coding copilots, and batch analytical tasks.",
    businessProblem: "Delivers frontier-class reasoning while keeping enterprise token spend sustainable."
  },
  "Cursor AI": {
    what: "AI-native code editor with full-repo context, multi-file edits, and interactive debugging.",
    where: "Full-stack feature delivery, refactoring legacy modules, and writing unit tests.",
    businessProblem: "Accelerates engineering velocity without sacrificing architectural quality or reviews."
  },
  "GitHub Copilot (Microsoft Copilot)": {
    what: "IDE-integrated coding assistant providing real-time completions, explanations, and PR guidance.",
    where: "Boilerplate elimination, test generation, API wiring, and unfamiliar codebase onboarding.",
    businessProblem: "Reduces developer context switching and speeds up routine pull request turnaround."
  },
  "Replit AI": {
    what: "Cloud IDE combining instant environments with autonomous AI scaffolding and live hosting.",
    where: "Hackathons, clickable stakeholder demos, and quick internal tools.",
    businessProblem: "Validates product ideas in hours instead of waiting weeks for infra setup."
  },
  "Lovable AI / Emergent AI": {
    what: "Prompt-to-app builders that generate clean UI layouts, flows, and full-stack MVP skeletons.",
    where: "Early discovery workshops, client pitches, and rapid SaaS concept testing.",
    businessProblem: "Lowers the cost of testing market demand before investing a full engineering sprint."
  },
  "Midjourney": {
    what: "High-craft generative image model producing editorial visuals, concepts, and brand art.",
    where: "Landing page hero art, campaign visuals, product moodboards, and brand exploration.",
    businessProblem: "Shrinks creative exploration cycles from days of mockups to immediate visual options."
  },
  "Sora AI": {
    what: "Text-to-video generative model capable of producing coherent, cinematic product clips.",
    where: "Explainer visuals, feature launch teasers, and storytelling prototypes.",
    businessProblem: "Enables small teams to produce compelling launch media without heavy studio budgets."
  },
  "Luma AI": {
    what: "3D capture and generative scene platform turning photos/prompts into interactive 3D assets.",
    where: "Product showcases, AR previews, and spatial web experiences.",
    businessProblem: "Brings photorealistic 3D product storytelling to e-commerce without costly scans."
  },
  "ElevenLabs": {
    what: "Ultra-realistic neural voice synthesis supporting expressive speech and multilingual dubbing.",
    where: "Voice assistants, product walkthroughs, accessibility narration, and localization.",
    businessProblem: "Lets businesses localize customer voice experiences across languages instantly."
  },
  "Suno": {
    what: "Generative audio platform creating custom background music and jingles from text prompts.",
    where: "Demo reels, event intros, creator content, and branded audio prototypes.",
    businessProblem: "Removes licensing friction and speeds up media production for marketing teams."
  },
  "Notion AI": {
    what: "Workspace-embedded AI that searches, summarizes, and drafts inside team docs and wikis.",
    where: "Meeting notes, PRDs, SOPs, sprint recaps, and internal knowledge retrieval.",
    businessProblem: "Eliminates information silos so teams stop re-answering the same operational questions."
  },
  "Perplexity AI": {
    what: "Citation-backed AI answer engine combining live web search with concise synthesis.",
    where: "Market research, competitor benchmarking, tech due diligence, and fact-checking.",
    businessProblem: "Turns hours of tab-hopping research into verified, source-linked briefs in seconds."
  },
  "NotebookLM": {
    what: "Source-grounded research notebook that answers strictly from your uploaded PDFs and notes.",
    where: "Learning new domains, reviewing RFPs, studying documentation, and audio briefings.",
    businessProblem: "Helps analysts digest dense reports quickly with minimal hallucination risk."
  },
  "Gamma AI": {
    what: "AI presentation builder turning outlines or briefs into polished, structured slide decks.",
    where: "Executive updates, pitch decks, architecture proposals, and sales enablement.",
    businessProblem: "Saves hours of slide formatting so teams focus on strategy and decisions."
  },
  "Google AI Studio": {
    what: "Rapid workbench for testing Gemini prompts, system instructions, schemas, and parameters.",
    where: "Prompt engineering, structured JSON prototyping, and model evaluation before coding.",
    businessProblem: "De-risks AI features early by proving output accuracy before backend integration."
  },
  "n8n": {
    what: "Extensible workflow automation platform combining webhooks, APIs, logic nodes, and AI agents.",
    where: "Lead routing, CRM sync, Slack/email triage, report pipelines, and RAG ingestion.",
    businessProblem: "Replaces repetitive manual ops work with auditable, 24/7 automated pipelines."
  },
  "Zapier": {
    what: "No-code automation hub connecting thousands of SaaS apps through trigger-action workflows.",
    where: "Form-to-CRM syncing, alerts, invoicing handoffs, and lightweight marketing ops.",
    businessProblem: "Unlocks instant cross-app automation for business teams without engineering bottlenecks."
  }
};
