# LLM Cost Optimizer

## Project Overview

LLM Cost Optimizer is a workload-based LLM cost analysis web application with a working MVP. Users can enter workload details, including provider, model, request volume, token usage, task type, and quality requirements, to estimate monthly and annual costs and compare potential savings from batch processing and prompt caching. This is not a real-time API monitoring or live usage tracking platform.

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
   cd ~/llm-cost-optimizer
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Open `.env.local` and replace the placeholder `DATABASE_URL` with your Neon PostgreSQL connection string. Keep this file private and never commit it.

3. **Install dependencies** (using `npm ci` for reproducible installs)
   ```bash
   npm ci
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to http://localhost:3000

## Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm test` | Run Vitest test suite |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Run TypeScript type checking |

## Current Project Status

**Core Workload Calculator and Report Generation MVP - IMPLEMENTED**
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
### Implemented Features
- [x] Workload input form and multiple workload calculations
- [x] Multi-provider model and pricing catalog
- [x] Deterministic cost calculation engine
- [x] Results dashboard with savings breakdown and comparisons
- [x] Batch processing and prompt caching savings calculations
- [x] Lead capture API with backend persistence
- [x] Automated tests (Vitest)
- [x] UUID-based report generation and retrieval through shareable report URLs

### Remaining Features
- [ ] AI-assisted natural-language workload intake with manual fallback
- [ ] Advanced recommendations: model downgrade, request routing, and committed-capacity optimization
- [ ] Access controls and privacy review for public report URLs
- [ ] API rate limiting and request body size limits
- [ ] Dedicated Reports API tests
- [ ] CI/CD pipeline
- [ ] Final security review

---

*This project was initialized with AI coding assistance (Claude). All configurations reviewed by human developer.*
