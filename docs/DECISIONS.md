# SPARK — Decisions log

**Spec:** `PLAN.md` v1.1 (living execution plan)  
Record locked choices here. Open items stay open until you pick.

## Identity

| Item | Choice |
|------|--------|
| Name | SPARK Quality Pipeline |
| Expansion | Self-documenting Pipeline for Automated Release on Kubernetes |
| Flow label (UI/docs only) | Scan → Package → Automate → Release → Kubernetes |
| Primary artifact | Documentation website |
| Backend/API demo | Not required for v1 |
| Cost | Zero ongoing cost |
| Cloud K8s (EKS/GKE/AKS) | Out of scope |

## Platform (locked)

| Area | Choice | Why |
|------|--------|-----|
| Frontend | Vite + React + TypeScript + Tailwind | Static-friendly, free host |
| Theme | Matrix terminal (black + green) | Strong engineering signal |
| CI/CD | GitHub Actions | Free public runners |
| Scan | Trivy | Deps + image |
| Container | Docker | Universal package |
| K8s package | Helm | Production-like releases |
| Cluster | kind | Real K8s, $0 |
| IaC | Terraform (local/kind-focused) | Signal without paid cloud |
| Observability | Light probes/health only | No full Prom/Grafana |
| kubectl docs | Project commands only | No generic encyclopedia |

## Open — you must choose (Phase 0.3)

| Decision | Options | Status | Your value |
|----------|---------|--------|------------|
| GitHub remote URL | `https://github.com/<you>/spark-quality-pipeline` | **OPEN** | |
| Container registry | **A)** GHCR (recommended) · **B)** Docker Hub | **OPEN** | |
| Static site host | **A)** GitHub Pages (recommended) · **B)** Vercel | **OPEN** | |
| Terraform v1 path | **A)** Helm/kube modules · **B)** kind automation · **C)** defer | **OPEN** (Phase 5) | |
| Image name | e.g. `ghcr.io/<you>/spark-quality-pipeline` | **OPEN** | |
| Personal site case-study card | yes / later / no | OPEN (default later) | |

## Security rules

1. Never commit secrets (`.env`, tokens, kubeconfigs with creds).
2. Never paste PATs/passwords into chat — say “secret added in GitHub” only.
3. Actions secrets only when required; prefer `GITHUB_TOKEN` for GHCR.

## Change log

| Date | Note |
|------|------|
| 2026-03-28 | Initial decisions. |
| 2026-03-28 | Aligned to Spec v1.0 (primary site, kubectl 3.5, light observability). |
| 2026-03-28 | **v1.1 plan:** living steps; Terraform phase (local/$0); active work = GitHub remote. |
