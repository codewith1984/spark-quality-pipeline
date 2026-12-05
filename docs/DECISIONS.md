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

## Locked in Phase 0

| Decision | Value | Status |
|----------|-------|--------|
| GitHub remote URL | https://github.com/codewith1984/spark-quality-pipeline | **LOCKED** (step 0.1) |
| GitHub user/org | `codewith1984` | **LOCKED** |
| Container registry | GHCR | **LOCKED** |
| Static site host | GitHub Pages | **LOCKED** |
| Image name | ghcr.io/codewith1984/spark-quality-pipeline | **LOCKED** |

## Locked in Phase 2

| Decision | Value | Status |
|----------|-------|--------|
| CI workflow | `.github/workflows/ci.yml` on push/PR to `main` | **LOCKED** |
| Quality gates | lint → typecheck → test → build → Trivy fs | **LOCKED** |
| Trivy fail policy | Fail on CRITICAL + HIGH · `ignore-unfixed: true` | **LOCKED** |
| Pages deploy | `.github/workflows/pages.yml` (separate deploy path) | **LOCKED** |

## Open — later phases

| Decision | Options | Status | Your value |
|----------|---------|--------|------------|
| Terraform v1 path | **A)** Helm/kube modules · **B)** kind automation · **C)** defer | **OPEN** (Phase 5) | |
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
| 2026-03-28 | **0.1 done:** remote locked to https://github.com/codewith1984/spark-quality-pipeline · active = tool verify (0.2). |
| 2026-03-28 | **0.3 done:** Registry = GHCR, Host = GitHub Pages, Image = ghcr.io/codewith1984/spark-quality-pipeline. |
| 2026-03-29 | **Phase 2 started:** CI workflow adds test + Trivy fs; fail on CRITICAL/HIGH. |