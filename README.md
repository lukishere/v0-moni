# ⚡ VANGUARD MONITORING

> Enterprise AI Workflow Monitoring Dashboard — powered by [n8n](https://n8n.io)

![VANGUARD Banner](https://img.shields.io/badge/VANGUARD-MONITORING-00d4ff?style=for-the-badge&logoColor=white)
![React](https://img.shields.io/badge/React-18.3-61dafb?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178c6?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.4-646cff?style=flat-square&logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss)

---

## Features

| Feature | Description |
|---|---|
| **Live n8n workflows** | Connects to any n8n instance via REST API |
| **Workflow Graph** | Interactive node graph with React Flow |
| **Analytics Panel** | 7-day execution trends with Recharts |
| **Cyberpunk Theme** | Neon glow, dark bg, animated accents |
| **Multi-Tenant** | Workspace selector + Supabase schema |
| **Framer Motion** | Smooth page transitions & card animations |
| **Live Search** | Filter by name, description, or tags |
| **Grid & List** | Toggle between card grid and table views |

---

## Quick Start

```bash
# 1. Clone
git clone https://github.com/your-org/vanguard-monitoring
cd vanguard-monitoring

# 2. Install
npm install

# 3. Configure
cp .env.example .env
# Edit .env with your n8n URL and API key

# 4. Run
npm run dev
# → http://localhost:5173
```

---

## Environment Variables

```env
# Required for live data (leave blank to use demo data)
VITE_N8N_URL=https://your-n8n.domain.com
VITE_N8N_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx

# Optional: Supabase for multi-tenant
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...
```

---

## Project Structure

```
src/
├── App.tsx                     # Root layout + routing
├── index.css                   # Cyberpunk styles
├── components/
│   ├── ui/                     # shadcn/ui primitives
│   ├── WorkflowCard.tsx        # Cyberpunk card with glow
│   ├── WorkflowList.tsx        # Grid view
│   ├── WorkflowListView.tsx    # Table view
│   ├── WorkflowDetails.tsx     # 2/3 graph + 1/3 analytics
│   ├── WorkflowGraph.tsx       # React Flow interactive graph
│   ├── AnalyticsPanel.tsx      # Recharts area + bar charts
│   ├── NodeCard.tsx            # Individual node visualization
│   ├── WorkspaceSelector.tsx   # Multi-tenant workspace dropdown
│   ├── FolderList.tsx          # Sidebar navigation
│   └── ApiCredentialsDialog.tsx
├── context/
│   └── WorkspaceContext.tsx    # Global workspace state
├── hooks/
│   └── useN8nWorkflows.ts      # n8n API + mock data fallback
├── data/
│   └── mockData.ts             # Demo workflows + execution history
├── types/
│   └── workflow.ts             # TypeScript interfaces
└── lib/
    └── utils.ts                # cn(), formatDate(), formatDuration()

supabase/
└── schema.sql                  # Multi-tenant Postgres schema
```

---

## Tech Stack

- **React 18** + **TypeScript** — type-safe UI
- **Vite** — lightning-fast dev server & build
- **Tailwind CSS** — cyberpunk utility classes
- **Framer Motion** — page transitions & card animations
- **React Flow** (`reactflow`) — interactive workflow graphs
- **Recharts** — area + bar execution analytics
- **Radix UI** — accessible dialog, dropdown, tabs primitives
- **Lucide React** — icon set
- **Supabase** — multi-tenant auth + Postgres (optional)

---

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Set environment variables
vercel env add VITE_N8N_URL
vercel env add VITE_N8N_API_KEY
```

Or use the included `vercel.json` for one-click deploy.

---

## Multi-Tenant Setup (Supabase)

1. Create a Supabase project
2. Run `supabase/schema.sql` in the SQL editor
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`
4. Each workspace maps to one or more n8n instances

---

## n8n API Setup

1. Open your n8n instance
2. Go to **Settings → API**
3. Create a new API key
4. Click the settings icon in the VANGUARD header
5. Enter your n8n URL and API key
6. Workflows load in real time

---

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start dev server on port 5173 |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint check |

---

## License

MIT — VANGUARD MONITORING