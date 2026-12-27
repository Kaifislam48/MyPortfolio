# Kaif Islam — Developer Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live-my--portfolio--rtax.vercel.app-4F46E5?style=for-the-badge&logo=vercel&logoColor=white)](https://my-portfolio-rtax.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Kaifislam48-0F172A?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Kaifislam48)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-kaifislam49-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/kaifislam49/)

Personal portfolio of **Kaif Islam** — a Software Engineer specializing in **Artificial Intelligence, Generative AI, and Full-Stack Development**, based in **Bengaluru, India**. Built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion to showcase production AI systems, full-stack applications, business intelligence analytics, and certifications.

---

## Live Preview

**[https://my-portfolio-rtax.vercel.app/](https://my-portfolio-rtax.vercel.app/)**

---

## Key Features

- **Dual Role View Switcher** — Switch seamlessly between **AI Engineer** and **Software Engineer** profiles; dynamically updates headline, bio, typing focus keywords, skill ordering, and project prioritization.
- **8-Theme Dynamic System** — Launches in **Crisp Ivory & Royal Indigo** (clean light editorial aesthetic) with 7 additional dark themes (*Midnight Blue, Aurora, Royal Purple, Ocean, Emerald Night, Cyber Neon, Sunset*), persisted via `localStorage`.
- **Responsive Card Interactions** — High-stiffness spring hover physics (`stiffness: 720, damping: 30, mass: 0.5`), fast `0.14s` border/shadow transitions, and a delegated zero-rerender cursor-follow spotlight (`--mouse-x` / `--mouse-y`).
- **Ambient Motion & Accessibility** — Subtle animated aurora blobs, floating particles, desktop-only cursor glow, scroll progress bar, keyboard-friendly navigation, and full `prefers-reduced-motion` support.
- **Reliable UX Details** — Reload-safe scroll-to-top handling, direct `tel:` / `mailto:` actions, and one-click PDF resume download (`KaifIslam_AIEngineerResume.pdf`).
- **SEO Ready** — Configured with `metadataBase`, `robots.txt`, and `sitemap.xml` via Next.js App Router.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| UI Library | [React 19](https://react.dev/) |
| Language | [TypeScript 6](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) + CSS Custom Properties |
| Motion | [Framer Motion 12](https://www.framer.com/motion/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Deployment | [Vercel](https://vercel.com/) |

---

## Featured Projects

| Project | Category | Summary | Source |
| --- | --- | --- | --- |
| **RenewGuard** | AI & ML | AI-assisted contract & renewal intelligence platform using Claude LLM via MCP for structured extraction, risk assessment, human-in-the-loop review, and audit trails. | [GitHub](https://github.com/Kaifislam48/renewguard) |
| **DukaanOS AI** | AI & ML | Multilingual voice-first Generative AI financial assistant (Hindi, Hinglish, English) with local `Qwen2.5:3B` / Ollama inference and transactional PostgreSQL guarantees. | [GitHub](https://github.com/Kaifislam48/DukaanOS-AI) |
| **TravelPulse Analytics** | AI & BI | End-to-end B2B travel analytics & Power BI platform analyzing 25,000 bookings across 500 agents and 100 suppliers with PostgreSQL, SQL CTEs/window functions, Excel, and DAX. | [GitHub](https://github.com/Kaifislam48/TravelPulse-Analytics) |
| **InterviewIQ** | Software + AI | Full-stack technical assessment & interview intelligence platform with ATS resume feedback, AI mock interviews, and a sandboxed Node.js VM code runner. | [GitHub](https://github.com/Kaifislam48/InterviewIQ-AI-Powered-Technical-Assessment-Interview-Intelligence-Platform) |
| **AI-Based Crop Recommendation System** | AI & ML | ML crop recommendation engine trained on environmental and soil features with real-time prediction UI. | [GitHub](https://github.com/Kaifislam48/AI-Based-Crop-Recommendation-System) |
| **IMDb Sentiment Classifier** | AI & ML | Deep learning NLP app for sentiment classification over 50,000 reviews using RNN, LSTM, GRU, and BiLSTM models. | [GitHub](https://github.com/Kaifislam48/IMDB-Movie-Reviews-Sentiment-Analysis-Using-Deep-Learning-Models) |

---

## Core Areas of Expertise

- **Artificial Intelligence** — Generative AI, LLMs, SLMs, RAG, Agentic AI, Multi-Agent Systems, Model Context Protocol (MCP), A2A, AI Evaluation
- **AI Frameworks** — LangChain, LangGraph, Google ADK, LlamaIndex, Ollama
- **Software Engineering** — Python, C++, JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js, FastAPI, REST APIs
- **System Architecture** — System Design, Distributed Systems, Database Architecture, API Development, Microservices
- **Cloud & DevOps** — Microsoft Azure, Docker, Kubernetes, CI/CD, GitHub Actions, Nginx, Prometheus, Grafana
- **Databases** — PostgreSQL, MongoDB, MySQL, Redis, FAISS

---

## Project Structure

```text
Portfolio/
├── app/
│   ├── globals.css              # 8-theme CSS variables, light/dark tokens, utilities, reduced-motion
│   ├── layout.tsx               # Root layout, Inter font, ThemeProvider, SEO metadata
│   ├── page.tsx                 # Main route entry rendering PortfolioShell
│   ├── robots.ts                # Search engine crawler rules
│   └── sitemap.ts               # Dynamic sitemap generation
├── components/
│   ├── portfolio-shell.tsx      # Core portfolio UI, view switcher, spring cards, live spotlight
│   ├── theme-provider.tsx       # Theme context + localStorage persistence
│   ├── theme-switcher.tsx       # Floating theme palette popover
│   ├── animated-background.tsx  # Theme-aware ambient aurora blobs & particles
│   └── cursor-glow.tsx          # Desktop-only subtle cursor glow
├── constants/
│   └── data.ts                  # Single source of truth for bio, skills, projects, certs & profiles
├── public/
│   ├── assets/
│   │   └── Profile.jpeg         # Hero profile portrait
│   └── resumes/
│       └── KaifIslam_AIEngineerResume.pdf
├── utils/
│   └── cn.ts                    # Conditional className helper
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## Getting Started Locally

### Prerequisites

- Node.js `18+` (LTS recommended)
- npm `9+`

### Installation & Development

```bash
# Clone the repository
git clone https://github.com/Kaifislam48/MyPortfolio.git
cd MyPortfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

---

## Customization

All portfolio content is centralized in [`constants/data.ts`](constants/data.ts):

- **Personal details & links**: `personalInfo`
- **Role views (AI / Software)**: `profileViews`
- **Skills**: `skills`
- **Projects**: `projects`
- **AI Stack & Workflow**: `aiStackWorkflow`
- **UI/UX Design & Prototyping**: `uiUxDesign`
- **Coding Profiles**: `codingProfiles`
- **Certifications**: `certifications`
- **Experience & Education**: `timeline`

To update the downloadable resume or profile photo, replace the files in:
- `public/resumes/KaifIslam_AIEngineerResume.pdf`
- `public/assets/Profile.jpeg`

---

## Deployment (Vercel)

1. Push changes to the `main` branch on GitHub.
2. Vercel automatically builds and deploys the repository using the `Next.js` framework preset (`npm run build`).
3. Update `metadataBase`, `app/sitemap.ts`, and `app/robots.ts` if attaching a custom domain.

---

## Contact

- **Location**: Bengaluru, India
- **Email**: [kaifislam48@gmail.com](mailto:kaifislam48@gmail.com)
- **Phone**: [+91 70612 10070](tel:7061210070)
- **LinkedIn**: [linkedin.com/in/kaifislam49](https://www.linkedin.com/in/kaifislam49/)
- **GitHub**: [github.com/Kaifislam48](https://github.com/Kaifislam48)

---

## License

Licensed under the [MIT License](package.json). © Kaif Islam.
