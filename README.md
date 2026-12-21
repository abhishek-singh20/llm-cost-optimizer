# LLM Cost Optimizer

## Project Overview

LLM Cost Optimizer is a **workload-based LLM cost analysis and optimization web application** under development. The planned application will let users enter workload details — provider, model, request volume, token usage, task type, and optimization preferences — to estimate current spend, compare suitable alternatives, and calculate potential savings. Optional AI-assisted natural-language intake and manual workload entry are planned features. This is **not** a real-time API monitoring or live usage tracking platform.

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.5.3 | React framework with server-side rendering and API routes |
| React | 19.3.1 | Component library for UI |
| TypeScript | 5.9.3 | Static type checking |
| Tailwind CSS | 4.3.3 | Utility-first CSS framework |
| Node.js | 24.24.0 | JavaScript runtime |
| npm | 11.21.3 | Package manager |
| Git | 2.53.0 | Version control |

## Local Setup Instructions (Ubuntu/WSL2)

### Prerequisites
- Ubuntu 26.04 or WSL2 on Windows 11
- Node.js 24.24.0
- npm 11.21.3
- Git 2.53.0

### Setup Steps

1. **Navigate to the project**
   ```bash
   cd /path/to/llm-cost-optimizer
   ```

2. **Install dependencies** (using `npm ci` for reproducible installs)
   ```bash
   npm ci
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to http://localhost:3000

## Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Current Project Status

**Part 1: Documentation Foundation - IN PROGRESS**

### Completed Setup (December 18–19, 2026)
- ✅ Next.js project initialized (v16.5.3) on Windows — **December 18**
- ✅ React 19.3.1 installed
- ✅ TypeScript configured
- ✅ Tailwind CSS 4.3.3 integrated
- ✅ ESLint configured
- ✅ Dependencies installed via `npm ci` on Ubuntu WSL2 — **December 19**
- ✅ Node.js v24.24.0, npm 11.21.3, Git 2.53.0 verified on Ubuntu — **December 19**
- ✅ Git repository initialized on `main` branch with first commit — **December 19**
- ✅ Production build succeeded in Windows environment — **December 18**

### Planned Features (Not Yet Implemented)
- [ ] Workload input form with multiple workload lines and persistence
- [ ] AI-assisted natural-language workload intake with manual fallback
- [ ] Multi-provider model and pricing catalog
- [ ] Deterministic cost calculation and optimization engine
- [ ] Optimization recommendations: model downgrade, prompt caching, batch processing, request routing, and committed capacity only where verified
- [ ] Results dashboard with savings breakdown and comparisons
- [ ] Email lead capture with backend persistence
- [ ] Shareable public report URL with private information excluded
- [ ] Automated tests and CI/CD
- [ ] `.env.example` and security controls

---

*This project was initialized with AI coding assistance (Claude). All configurations reviewed by human developer.*