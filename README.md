# SPARK Quality Pipeline

**SPARK** = **S**elf-documenting **P**ipeline for **A**utomated **R**elease on **K**ubernetes

> The portfolio that ships itself — and explains how.

A modern, transparent engineering portfolio system (React + TypeScript + Tailwind) that documents its own architecture, CI/CD pipeline, Kubernetes deployment (kind + Helm), testing strategy, and engineering decisions.

**Theme:** dark / Matrix-inspired terminal aesthetic (black + green phosphor)  
**Cost model:** all free tools · zero ongoing cost  
**Audience:** Staff / Senior SDET · Quality Engineering · platform-minded engineers

---

## Locked identity

| Item | Value |
|------|--------|
| Product name | SPARK Quality Pipeline |
| Abbreviation | SPARK |
| Expansion | Self-documenting Pipeline for Automated Release on Kubernetes |
| Repo | `spark-quality-pipeline` |
| Live site | https://codewith1984.github.io/spark-quality-pipeline/ |
| Pipeline flow label (not the name) | Scan → Package → Automate → Release → Kubernetes |

---

## What this project is

- A **self-documenting website** that explains how it is built, tested, scanned, packaged, and deployed
- A **real CI/CD path**: GitHub Actions → tests → Trivy → Docker → registry → Helm → kind
- A **career signal artifact** you can share on LinkedIn and in interviews

The website is the primary artifact. Any backend/API is optional and secondary.

---

## Tech stack

| Layer | Tool | Purpose |
|-------|------|---------|
| Frontend | React + TypeScript + Tailwind | Public documentation site |
| CI/CD | GitHub Actions | Automated pipeline |
| Security | Trivy | Dependency + image scanning |
| Container | Docker | Packaging |
| Packaging | Helm | Kubernetes deployment |
| Orchestration | kind | Local Kubernetes cluster |
| Registry | GHCR or Docker Hub | Image storage |
| Hosting (site) | Vercel or GitHub Pages | Public static site |

---

## Out of scope

- Real AWS EKS or paid cloud Kubernetes control plane
- Full Prometheus/Grafana stack (unless added later)
- Complex multi-service business logic
- Auth / user accounts / sensitive data handling
- Paid tools or services

---

## Local development

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

### Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Local dev server |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Lint with Oxlint |
| `npm run typecheck` | TypeScript only |

---

## Roadmap (6 weeks)

| Phase | Focus |
|-------|--------|
| 0 | Foundation & alignment (scope, repo, toolchain) |
| 1 | Website core (sections, theme, first static deploy) |
| 2 | CI/CD (lint/test/scan/build/push) |
| 3 | Kubernetes + Helm (kind, chart, deploy path, kubectl reference) |
| 4 | Testing depth & pipeline hardening |
| 5 | Polish, case study, professional presence |

See **`PLAN.md`** (master done/todo tracker), plus `docs/DECISIONS.md` and `docs/PHASE0.md`.

---

## Success criteria

- [ ] Site clearly explains architecture, CI/CD, Helm, and Kubernetes deployment
- [ ] Full pipeline runs on every push (test → scan → build → deploy)
- [ ] App deploys to local kind via Helm
- [ ] Public GitHub repo with clean documentation
- [ ] Shareable on LinkedIn with strong technical signal
- [ ] Zero ongoing cost

---

## Project layout (early)

```text
spark-quality-pipeline/
├── docs/                  # decisions, phase notes
├── src/                   # React app (self-documenting site)
├── public/
├── helm/                  # (Phase 3) Helm chart
├── .github/workflows/     # (Phase 2) GitHub Actions
├── Dockerfile             # (Phase 2)
└── README.md
```

---

## License

Private until published. Intended to be a **public** portfolio repository.
