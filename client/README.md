# frontAdge

Ad creative analytics dashboard built as a Senior Frontend Engineer technical assessment for Adge.ai.

## Getting Started

### Prerequisites

- Node.js v18+
- The backend emulator running on port 3000 (see backend.js)

### Install & run

```bash
npm install
npm run dev
```

### Run with Docker

```bash
docker build -t frontadge .
docker run -p 8080:80 frontadge
```

## Design Rationale

The UI follows a sidebar-first layout with progressive disclosure — products are always visible in the sidebar, while stats and the wins feed fill the main content area based on the selected context. The visual tone is casual but professional: clean whites, restrained blue accent color, and zero decorative chrome keep the focus squarely on the data. Header controls (date range picker, theme toggle, last-updated indicator) sit in a persistent top bar for constant visibility without competing with the analytical content below.

## Performance & API Strategy

TanStack Query powers the data layer with per-component query keys that encode the selected product and date range, so caches invalidate automatically when context changes — no manual refetch logic needed. The wins feed uses `useInfiniteQuery` with IntersectionObserver-driven pagination to load ads on-demand as the user scrolls. Server health is polled every 30 seconds via a dedicated query, and the dashboard page is code-split with `React.lazy` to keep the initial bundle lean.

## Responsive Philosophy

The responsive layout is entirely CSS-driven with no JavaScript breakpoint detection. On desktop the sidebar provides persistent product navigation; on mobile it collapses to a fixed bottom nav bar with horizontally scrollable product pills. The stats grid reflows from 4 columns to 2 to 1, and the wins card grid from 4 to 3 to 2 to 1, ensuring comfortable readability at every viewport width.

## Tech Stack

| Tool | Purpose |
| --- | --- |
| Vite | Build tooling & dev server |
| React 18 | UI framework |
| TypeScript | Type safety |
| TanStack Query v5 | Server state management |
| Zustand | Client state management |
| React Router v6 | Routing |
| Tailwind CSS v3 | Utility-first styling |
