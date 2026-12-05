# Phase 0 — Foundation (working notes)

**Plan:** `PLAN.md` v1.1  
**Phase status:** IN PROGRESS  
**Active step:** **0.2 — Local DevOps tools**

**Repo:** https://github.com/codewith1984/spark-quality-pipeline

## How this phase works

1. Do only the **active step** in `PLAN.md` (top **NOW** section).
2. You run installs/commands; Grok guides and updates checkboxes.
3. When a step is finished, say `done 0.x` and paste what was asked (URL/versions).
4. Do not start CI/Docker/kind until Phase 0 exit is checked.

## Step status

| Step | Name | Status |
|------|------|--------|
| 0.1 | GitHub remote | **DONE** — https://github.com/codewith1984/spark-quality-pipeline |
| 0.2 | Local DevOps tools | **ACTIVE** |
| 0.3 | Registry + hosting decisions | Waiting |
| 0.4 | Repo settings | Waiting |

## Step 0.1 — done

- [x] Public repo `spark-quality-pipeline`
- [x] `origin` → `https://github.com/codewith1984/spark-quality-pipeline.git`
- [x] `main` pushed and in sync with `origin/main`

## Step 0.2 — tools to verify (now)

| Tool | Command | Status |
|------|---------|--------|
| Node/npm | `node -v` / `npm -v` | ok (project already runs) |
| Docker | `docker version` | ok — 29.4.1 (daemon up) |
| kubectl | `kubectl version --client` | ok — v1.34.1 |
| kind | `kind version` | ok — v0.33.0 |
| Helm | `helm version` | ok — v4.3.2 |
| Terraform | `terraform version` | ok — v1.17.3 |
| gh (optional) | `gh auth status` | pending |

## Step 0.3 — decisions (later)

- Registry: **GHCR (A)** or Docker Hub (B) — recommend **A**
- Host: **GitHub Pages (A)** or Vercel (B) — recommend **A** if staying all-in on GitHub

## Exit criteria

- [x] Public repo URL recorded
- [ ] Docker, kubectl, kind, Helm, Terraform verified (or install plan noted)
- [ ] Registry + hosting written in `docs/DECISIONS.md`

## Done in bootstrap (historical)

- [x] Name + expansion locked
- [x] Vite + React + TS + Tailwind
- [x] Matrix theme + product UI shell
- [x] `PLAN.md` living tracker v1.1
- [x] `npm run dev` works
- [x] GitHub remote + first push
