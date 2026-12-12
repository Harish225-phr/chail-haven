# Project memory

## Product intent & audience

- Repo: `Harish225-phr/chail-haven` (branch `main`), deployed to Vercel.
- App built on TanStack Start (React), uses Recharts for charting — likely a dashboard/data-oriented web app.

## Brand personality & voice

- No explicit brand signals yet.

## Visual design & UX direction

- No explicit design direction captured yet; Recharts usage suggests data-visualization UI.

## Decisions, constraints & rationale

- Framework: Vite + React, deployed via Vercel.
- Vercel blocks `@tanstack/start-server-core` < 1.169.39 / `@tanstack/react-start` < 1.168.60 due to XSS vulnerability (CVE-2026-102989, GHSA-qx66-fv34-fjm8). Upgraded the TanStack Start packages (and two companion TanStack packages) to fixed/compatible versions (resolved `start-server-core` 1.169.46); build verified locally.
- After a Vercel security block, the build cache is cleared automatically; a fresh redeploy is needed once changes are pushed to GitHub.
- Avoid overriding the vulnerable TanStack Start version via env flags; prefer dependency upgrades.
- Recharts 2.x is deprecated (npm warns); consider bumping to Recharts v3 later.

## Open questions & assumptions

- Product purpose and target audience not yet stated — infer from codebase on future turns.
- Whether the two companion TanStack packages should be kept on exact-pinned versions or a version range to avoid future drift.