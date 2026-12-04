# Phase 0 — Foundation (working notes)

**Plan:** `PLAN.md` v1.1  
**Phase status:** IN PROGRESS  
**Active step:** **0.1 — GitHub remote**

## How this phase works

1. Do only the **active step** in `PLAN.md` (top **NOW** section).
2. You run installs/commands; Grok guides and updates checkboxes.
3. When a step is finished, say `done 0.x` and paste what was asked (URL/versions).
4. Do not start CI/Docker/kind until Phase 0 exit is checked.

## Step status

| Step | Name | Status |
|------|------|--------|
| 0.1 | GitHub remote | **ACTIVE** |
| 0.2 | Local DevOps tools | Waiting |
| 0.3 | Registry + hosting decisions | Waiting |
| 0.4 | Repo settings | Waiting |

## Step 0.1 — what you do

1. Create public repo: `spark-quality-pipeline`
2. Push this folder to `main`
3. Send Grok the HTTPS repo URL

```bash
git remote add origin https://github.com/<YOU>/spark-quality-pipeline.git
git branch -M main
git add -A
git commit -m "chore: initial SPARK scaffold and product UI"
git push -u origin main
```

## Step 0.2 — tools to verify (later)

| Tool | Command |
|------|---------|
| Docker | `docker version` |
| kubectl | `kubectl version --client` |
| kind | `kind version` |
| Helm | `helm version` |
| Terraform | `terraform version` |

Node/npm already OK for this project.

## Step 0.3 — decisions (later)

- Registry: **GHCR (A)** or Docker Hub (B) — recommend **A**
- Host: **GitHub Pages (A)** or Vercel (B) — recommend **A** if staying all-in on GitHub

## Exit criteria

- [ ] Public repo URL recorded
- [ ] Docker, kubectl, kind, Helm, Terraform verified (or install plan noted)
- [ ] Registry + hosting written in `docs/DECISIONS.md`

## Done in bootstrap (historical)

- [x] Name + expansion locked
- [x] Vite + React + TS + Tailwind
- [x] Matrix theme + product UI shell
- [x] `PLAN.md` living tracker v1.1
- [x] `npm run dev` works
