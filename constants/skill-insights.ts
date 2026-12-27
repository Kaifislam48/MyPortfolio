export const SKILL_INSIGHTS: Record<string, { what: string; impact: string }> = {
  "Generative AI": {
    what: "Building systems that generate text, code, structured JSON, and multimodal content via foundation models.",
    impact: "Automates knowledge work, evaluation, and customer-facing workflows with measurable time savings."
  },
  "Large Language Models (LLMs)": {
    what: "Reasoning, summarization, extraction, and tool-calling models like GPT, Claude, Gemini, and Qwen.",
    impact: "Turns unstructured documents, voice, and queries into reliable product features."
  },
  "Small Language Models (SLMs)": {
    what: "Compact models optimized for low-latency, low-cost, or local on-device inference.",
    impact: "Powers privacy-first offline assistants like DukaanOS AI using Qwen2.5:3B via Ollama."
  },
  "Retrieval-Augmented Generation (RAG)": {
    what: "Grounding LLM answers in private, live documents fetched via hybrid or vector search.",
    impact: "Reduces hallucinations and keeps enterprise Q&A accurate and citation-backed."
  },
  "Agentic AI": {
    what: "Autonomous workflows that plan steps, invoke tools, validate results, and handle errors.",
    impact: "Executes end-to-end operations tasks instead of requiring manual back-and-forth prompts."
  },
  "Multi-Agent Systems": {
    what: "Coordinated specialist agents handling planning, execution, verification, and synthesis.",
    impact: "Breaks complex business pipelines into reliable, testable, modular steps."
  },
  "Model Context Protocol (MCP)": {
    what: "Standardized protocol connecting LLMs securely to APIs, databases, and verified tools.",
    impact: "Used in RenewGuard so Claude safely extracts contracts and assesses renewal risk."
  },
  "Agent2Agent (A2A)": {
    what: "Interoperability protocol allowing independent AI agents to collaborate and delegate tasks.",
    impact: "Enables cross-team and cross-vendor automation without brittle custom glue code."
  },
  "AI Evaluation": {
    what: "Measuring groundedness, accuracy, latency, safety, and prompt regressions systematically.",
    impact: "Prevents silent quality drops from reaching customers in production releases."
  },
  "LangChain": {
    what: "Composable framework for chaining prompts, retrievers, tools, and structured outputs.",
    impact: "Speeds up building and iterating on production RAG and LLM integrations."
  },
  "LangGraph": {
    what: "Stateful graph orchestration for cyclical, approval-gated, human-in-the-loop agents.",
    impact: "Makes multi-step AI automation predictable, auditable, and safe for real businesses."
  },
  "Google ADK": {
    what: "Google's Agent Development Kit for building, evaluating, and deploying multi-agent apps.",
    impact: "Provides structured tooling and orchestration aligned with enterprise cloud stacks."
  },
  "LlamaIndex": {
    what: "Data framework specializing in ingesting, indexing, and querying private documents with LLMs.",
    impact: "Turns scattered PDFs, tables, and wikis into accurate retrieval pipelines."
  },
  "Ollama": {
    what: "Local LLM runtime for serving open-weights models like Qwen and Llama without cloud APIs.",
    impact: "Enables zero-token-cost prototyping and privacy-sensitive deployments."
  },
  "Python": {
    what: "Primary language for AI engineering, FastAPI backends, data analysis, and automation.",
    impact: "Delivers fast prototyping and reliable ML/LLM production services."
  },
  "TypeScript": {
    what: "Statically typed JavaScript catching contract bugs at build time.",
    impact: "Keeps full-stack React, Next.js, and API codebases maintainable and reliable."
  },
  "C++": {
    what: "High-performance systems language with strong algorithmic and memory control.",
    impact: "Core foundation for solving 650+ DSA problems and performance-critical thinking."
  },
  "React.js": {
    what: "Component-driven UI library for fast, interactive web applications.",
    impact: "Powers responsive AI dashboards, assessment platforms, and analytics UIs."
  },
  "Next.js": {
    what: "Production React framework with App Router, SSR/SSG, SEO, and edge optimization.",
    impact: "Delivers fast, accessible, search-ready web experiences like this portfolio."
  },
  "FastAPI": {
    what: "High-throughput async Python API framework with Pydantic validation and OpenAPI docs.",
    impact: "Cleanly serves ML models, voice-parsed intents, and validated REST endpoints."
  },
  "System Design": {
    what: "Architecting scalable services, caching, data models, and fault-tolerant trade-offs.",
    impact: "Ensures applications stay fast, resilient, and cost-effective as traffic grows."
  },
  "Distributed Systems": {
    what: "Coordinating services, idempotency, retries, and consistency across networked nodes.",
    impact: "Prevents duplicate charges, race conditions, and silent failures in production."
  },
  "Database Architecture": {
    what: "Schema modeling, indexing, normalization, dimensional analytics, and transactions.",
    impact: "Supports fast dashboards, ACID financial ledgers, and reliable multi-tenant SaaS."
  },
  "API Development": {
    what: "Designing secure, versioned, well-validated REST APIs with clear error contracts.",
    impact: "Connects frontends, mobile clients, AI agents, and third-party services smoothly."
  },
  "Microsoft Azure": {
    what: "Enterprise cloud platform for Azure AI, compute, storage, RBAC, and monitoring.",
    impact: "Backed by Microsoft Certified: Azure AI Engineer Associate credentials."
  },
  "Docker": {
    what: "Containerization packaging apps and dependencies into consistent, portable images.",
    impact: "Eliminates environment drift across local dev, CI/CD, and production deploys."
  },
  "Kubernetes": {
    what: "Container orchestration for autoscaling, rolling deploys, and self-healing services.",
    impact: "Keeps production workloads highly available during spikes and releases."
  },
  "CI/CD": {
    what: "Automated build, test, and deployment pipelines (e.g., GitHub Actions).",
    impact: "Ships reliable updates faster with fewer manual deployment mistakes."
  },
  "PostgreSQL": {
    what: "ACID relational database for transactional apps, complex SQL analytics, and vectors.",
    impact: "Powers row-locked financial ledgers (DukaanOS AI) and B2B BI (TravelPulse Analytics)."
  },
  "MongoDB": {
    what: "Flexible NoSQL document store for evolving SaaS schemas and rapid iteration.",
    impact: "Stores assessment data, user analytics, and AI evaluation records in InterviewIQ."
  },
  "Redis": {
    what: "In-memory data store for low-latency caching, rate limiting, and session state.",
    impact: "Cuts database load and speeds up repeated API responses."
  },
  "PyTorch": {
    what: "Deep learning framework for training, fine-tuning, and serving neural networks.",
    impact: "Supports custom NLP, vision, and model evaluation workflows."
  },
  "Vector Search (FAISS)": {
    what: "Fast similarity search over high-dimensional embeddings.",
    impact: "Finds semantically matching resumes, docs, and records in milliseconds."
  },
  "Data Structures & Algorithms": {
    what: "Problem-solving foundation spanning trees, graphs, DP, greedy, and complexity analysis.",
    impact: "500+ GeeksforGeeks and 150+ LeetCode problems solved for efficient engineering."
  }
};
