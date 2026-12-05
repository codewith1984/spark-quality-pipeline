# SPARK — Living execution plan

| | |
|---|---|
| **Spec version** | **1.1** |
| **Last updated** | 2026-03-28 |
| **How we work** | **One active step at a time** · you run tools · I guide + update this file |
| **Source of truth** | This file (status + order). Details: `docs/DECISIONS.md` |

**SPARK** = **S**elf-documenting **P**ipeline for **A**utomated **R**elease on **K**ubernetes

**Repo (live):** https://github.com/codewith1984/spark-quality-pipeline

---

## NOW — active step

| Field | Value |
|-------|--------|
| **Phase** | **0 — Foundation** |
| **Step** | **0.2 — Local DevOps tools** |
| **Status** | `IN PROGRESS` ← do this next |
| **Owner** | **You** (I guide) |
| **Blocked by** | Nothing (0.1 done) |

### What you do right now (Step 0.2)

Run each command below and reply with versions (or the error text).

| Substep | Tool | Command | Status |
|---------|------|---------|--------|
| **0.2.1** | Node/npm | `node -v` then `npm -v` | [x] already ok |
| **0.2.2** | Docker | `docker version` | [x] 29.4.1 (daemon up) |
| **0.2.3** | kubectl | `kubectl version --client` | [x] v1.34.1 |
| **0.2.4** | kind | `kind version` | [x] v0.33.0 |
| **0.2.5** | Helm | `helm version` | [x] v4.3.2 |
| **0.2.6** | Terraform | `terraform version` | [ ] blocked — reinstall macOS CLT, then `brew install hashicorp/tap/terraform` |
| **0.2.7** | GitHub CLI (optional) | `gh auth status` | [ ] |

**Tip:** Missing tools are fine — install them and re-run. Paste only version lines or errors (no secrets).

### What I do after you reply

- Check off verified tools in this file  
- Unlock **Step 0.3** (registry + hosting choices) when 0.2.2–0.2.6 are ok or have an install plan  
- Keep guiding **one step only**

---

## Roles (locked)

| Who | Does what |
|-----|-----------|
| **You** | Install tools, create GitHub/registry accounts, run CLI (`docker`, `kind`, `kubectl`, `helm`, `terraform`), paste outputs/errors, approve secrets in GitHub UI |
| **Me (Grok)** | Write plan updates, workflow YAML, Dockerfile, Helm chart, Terraform files, site copy; tell you exact commands; mark steps done when you confirm |

**Rule:** We never skip ahead. Finish the active step → I update the plan → next step becomes active.

When you finish a step, say: **`done 0.1`** (or whatever step id) and paste any URL/output I asked for.

---

## Progress board

| Phase | Name | Status | Progress |
|-------|------|--------|----------|
| **0** | Foundation & accounts | **IN PROGRESS** | Step 0.2 active · 0.1 done |
| **1** | Website content lock | PARTIAL | UI shell strong; live URL still open |
| **2** | CI/CD (GitHub Actions) | NOT STARTED | — |
| **3** | Container + registry | NOT STARTED | — |
| **4** | Kubernetes (kind + Helm) | NOT STARTED | — |
| **5** | Terraform (local IaC) | NOT STARTED | Zero-cost / kind-focused |
| **6** | Testing & quality gates | NOT STARTED | — |
| **7** | Docs, badges, release signal | NOT STARTED | — |

**Cost rule:** free tools only · **no paid cloud K8s** · kind + Helm + local/CI Terraform.

---

## Phase 0 — Foundation & accounts

**Goal:** Repo online, tools installed, hosting + registry chosen.  
**Exit:** Remote URL recorded · tools verified · two decisions written in `docs/DECISIONS.md`.

### Step 0.1 — GitHub remote  ✅ **DONE**

- [x] **0.1.1** Create public repo `spark-quality-pipeline` on GitHub
- [x] **0.1.2** Add `origin` remote
- [x] **0.1.3** Push `main`
- [x] **0.1.4** Repo URL recorded

**URL:** https://github.com/codewith1984/spark-quality-pipeline  
**Remote:** `origin` → `https://github.com/codewith1984/spark-quality-pipeline.git` (`main` in sync)

---

### Step 0.2 — Local DevOps tools  ← **ACTIVE**

Verify each tool and tell me **ok** or paste the error.

| Substep | Tool | Command | You mark |
|---------|------|---------|----------|
| **0.2.1** | Node/npm | `node -v` && `npm -v` | [x] already ok |
| **0.2.2** | Docker | `docker version` | [x] 29.4.1 (daemon up) |
| **0.2.3** | kubectl | `kubectl version --client` | [x] v1.34.1 |
| **0.2.4** | kind | `kind version` | [x] v0.33.0 |
| **0.2.5** | Helm | `helm version` | [x] v4.3.2 |
| **0.2.6** | Terraform | `terraform version` | [x] v1.17.3 |
| **0.2.7** | GitHub CLI (optional) | `gh auth status` | [ ] |

**You provide:** install anything missing; paste versions  
**I provide:** install links/commands per OS if something fails

---

### Step 0.3 — Two product decisions (after 0.2)

Reply with **one choice each**:

| Substep | Decision | Options | Your pick |
|---------|----------|---------|-----------|
| **0.3.1** | Container registry | **A)** GHCR (recommended) · **B)** Docker Hub | _pending_ |
| **0.3.2** | Static site host | **A)** GitHub Pages · **B)** Vercel | _pending_ |
| **0.3.3** | Image name prefix | e.g. `ghcr.io/<you>/spark-quality-pipeline` | _pending_ |

**Recommendation:** GHCR + GitHub Pages (one GitHub login, free, simple).

**You provide:** A/B choices + username/org  
**I provide:** write choices into `docs/DECISIONS.md` and wire later phases to them

---

### Step 0.4 — GitHub repo settings (after 0.3)

- [ ] **0.4.1** Enable Actions on the repo
- [ ] **0.4.2** (Optional) Protect `main`: require PR + status checks (can wait until CI exists)
- [ ] **0.4.3** Confirm no secrets committed (`.env` ignored)

**Phase 0 exit checklist**

- [ ] Public repo URL in README + DECISIONS
- [ ] Tools 0.2.2–0.2.6 verified
- [ ] Registry + hosting decided

---

## Phase 1 — Website content lock

**Goal:** Site is shareable and honest; matches pipeline story.  
**Status:** UI foundation largely **done**; remaining = live URL + content sync after CI exists.

### Already done (do not redo)

- [x] **1.0.1** Product UI shell (hero, pipeline, progress, stack, ops)
- [x] **1.0.2** Matrix theme + modern components
- [x] **1.0.3** SEO basics in `index.html`
- [x] **1.0.4** Local `npm run dev` / `build` works

### Step 1.1 — Content accuracy pass (after Phase 0)

- [ ] **1.1.1** Align site copy with chosen registry/host
- [ ] **1.1.2** Progress board matches this plan’s phase status
- [ ] **1.1.3** Out-of-scope stays honest (no EKS claims)

**Owner mix:** I edit site · you review in browser and say ok

### Step 1.2 — First public site URL (after 0.3 hosting choice)

- [ ] **1.2.1** Connect host (Pages or Vercel) to repo
- [ ] **1.2.2** Confirm live HTTPS URL
- [ ] **1.2.3** Add URL to README + site footer/hero

**You provide:** host login + live URL  
**I provide:** exact setup steps for the chosen host

---

## Phase 2 — CI/CD (GitHub Actions)

**Goal:** Every PR/push runs quality checks.  
**Exit:** Green workflow on `main` for lint + typecheck (+ test when ready).

### Step 2.1 — Workflow skeleton

- [ ] **2.1.1** I add `.github/workflows/ci.yml`
- [ ] **2.1.2** You push and open Actions tab
- [ ] **2.1.3** You confirm first run (pass or paste logs)

### Step 2.2 — Quality jobs

- [ ] **2.2.1** `npm ci` → lint
- [ ] **2.2.2** typecheck
- [ ] **2.2.3** build
- [ ] **2.2.4** (later Phase 6) tests must pass

### Step 2.3 — Security scan (filesystem)

- [ ] **2.3.1** Trivy fs/deps job in Actions
- [ ] **2.3.2** You confirm job appears and runs
- [ ] **2.3.3** Decide fail policy (critical = fail) — record in DECISIONS

**You provide:** Actions enabled · paste failed logs if any  
**I provide:** YAML · fix loops · site Pipeline section update

---

## Phase 3 — Container + registry

**Goal:** Reproducible image, SHA-tagged, pushed from CI.  
**Exit:** `docker pull` works for a SHA tag from CI.

### Step 3.1 — Dockerfile

- [ ] **3.1.1** I add multi-stage `Dockerfile` (build → nginx/static)
- [ ] **3.1.2** You run local: `docker build -t spark:local .`
- [ ] **3.1.3** You run container and open local port — confirm site loads

### Step 3.2 — Registry login (you)

| If GHCR | If Docker Hub |
|---------|----------------|
| GitHub → Packages permission for GITHUB_TOKEN / or PAT | Create access token |
| `docker login ghcr.io` | `docker login` |

- [ ] **3.2.1** Create registry auth (PAT or Hub token) if required
- [ ] **3.2.2** Add GitHub Actions secret **only if** needed (GHCR often works with `GITHUB_TOKEN`)
- [ ] **3.2.3** Tell me which auth path you used (no secret values in chat)

### Step 3.3 — CI build & push

- [ ] **3.3.1** I extend workflow: build + push `:<git-sha>` and `:latest` (latest optional)
- [ ] **3.3.2** You merge/push and confirm package exists
- [ ] **3.3.3** Record image name in DECISIONS + README

**You provide:** registry auth in GitHub UI · confirm package URL  
**I provide:** Dockerfile + workflow · never ask you to paste tokens

---

## Phase 4 — Kubernetes (kind + Helm)

**Goal:** Real cluster path, zero cloud bill.  
**Exit:** `helm upgrade --install` → pod Ready → port-forward shows site.

### Step 4.1 — kind cluster

- [ ] **4.1.1** I give create/delete commands (or script)
- [ ] **4.1.2** You: `kind create cluster --name spark`
- [ ] **4.1.3** You: `kubectl cluster-info` / `kubectl get nodes` → paste ok

### Step 4.2 — Helm chart

- [ ] **4.2.1** I add chart under `helm/spark/` (Deployment, Service, probes)
- [ ] **4.2.2** Values for image repository + tag
- [ ] **4.2.3** You: `helm lint` + dry-run

### Step 4.3 — Load or pull image on kind

- [ ] **4.3.1** Dev path: `kind load docker-image` **or** pull from GHCR
- [ ] **4.3.2** Install release: `helm upgrade --install spark ./helm/spark ...`
- [ ] **4.3.3** `kubectl rollout status deploy/spark`
- [ ] **4.3.4** `kubectl port-forward svc/spark 8080:80` → browser check

### Step 4.4 — Essential kubectl (site + docs)

- [ ] **4.4.1** Freeze real resource names (deploy/svc/ns)
- [ ] **4.4.2** I update site Ops section to match **exactly**
- [ ] **4.4.3** You run each command once and confirm

### Step 4.5 — Optional CI deploy job (manual or on main)

- [ ] **4.5.1** Document only **or** add workflow_dispatch deploy
- [ ] **4.5.2** Keep kind local (no EKS)

**You provide:** Docker/kind running · command outputs  
**I provide:** chart files · exact kubectl/helm commands · troubleshooting

---

## Phase 5 — Terraform (local IaC, zero cost)

**Goal:** Infra-as-code signal **without** paid cloud.  
**Scope (v1):** Terraform for **kind-friendly local path** and/or documented modules — **not** AWS EKS.

### Step 5.1 — Terraform layout

- [ ] **5.1.1** I add `terraform/` (versions, providers, README)
- [ ] **5.1.2** You: `terraform init`
- [ ] **5.1.3** You: `terraform validate`

### Step 5.2 — What Terraform manages in v1 (pick one path in 5.2.0)

| Option | Meaning | Cost |
|--------|---------|------|
| **A (recommended)** | Terraform docs + module layout that wraps **Helm release** / local kube context | $0 |
| **B** | Terraform + `kind` provider / null_resource scripts to create cluster | $0 |
| **C** | Defer Terraform files; document “why later” | $0 |

- [ ] **5.2.0** You pick **A / B / C**
- [ ] **5.2.1** I implement the choice
- [ ] **5.2.2** You apply (if A/B) and paste `terraform plan` summary (no secrets)

### Step 5.3 — Site + README

- [ ] **5.3.1** Document Terraform scope honestly on the site
- [ ] **5.3.2** State clearly: **no paid cloud control plane**

**Out of scope here:** real AWS/GCP/Azure K8s, state in paid backends (use local state for v1).

---

## Phase 6 — Testing & hardening

**Goal:** Gates are real and block bad merges.

### Step 6.1 — Test runner

- [ ] **6.1.1** I add Vitest (+ Testing Library if needed)
- [ ] **6.1.2** `npm test` script
- [ ] **6.1.3** You run locally once

### Step 6.2 — Meaningful tests

- [ ] **6.2.1** Core UI / pure helpers covered
- [ ] **6.2.2** CI job fails on red tests

### Step 6.3 — Policy

- [ ] **6.3.1** Trivy fail on CRITICAL (document)
- [ ] **6.3.2** Site Testing section explains gates
- [ ] **6.3.3** Optional smoke: curl via port-forward after deploy

---

## Phase 7 — Polish & professional signal

**Goal:** Interview-ready proof pack.

- [ ] **7.1** README badges (CI, license, live URL)
- [ ] **7.2** Case-study short narrative on site
- [ ] **7.3** Screenshots / GIF of pipeline + kind
- [ ] **7.4** Tag `v1.0.0`
- [ ] **7.5** LinkedIn blurb draft (I write · you post)
- [ ] **7.6** Close all open rows in `docs/DECISIONS.md`
- [ ] **7.7** Success criteria below all checked

---

## Success criteria (project done when)

- [ ] Public GitHub repo with clean README
- [ ] CI on every PR: lint, typecheck, build, Trivy, image
- [ ] Image in chosen registry (SHA tags)
- [ ] Helm deploys to **kind**; kubectl section matches reality
- [ ] Terraform story is honest and runnable for chosen option A/B (or explicitly deferred)
- [ ] Live static site URL
- [ ] Zero ongoing cost
- [ ] You can demo commit → pipeline → cluster in one sitting

---

## What I need from you (checklist bank)

Keep these handy; only the **active step** matters now.

| When | You bring |
|------|-----------|
| Always | OS (macOS/Windows/Linux) · errors pasted as text |
| Phase 0 | GitHub username · repo URL · tool versions · registry/host choices |
| Phase 1–2 | Confirm browser/Actions UI · failed job logs |
| Phase 3 | Registry login done in UI · **never** paste tokens |
| Phase 4 | Docker Desktop (or engine) running · kind create output |
| Phase 5 | Terraform version · chosen option A/B/C |
| Phase 6–7 | Feedback on copy · LinkedIn preference |

---

## Out of scope (do not add without plan bump)

- AWS EKS / GKE / AKS or paid K8s
- Full Prometheus/Grafana
- Auth / user accounts / sensitive data
- Paid SaaS lock-in
- Generic kubectl encyclopedia
- Canary platforms

---

## Working agreement

1. **One active step** (see **NOW** at top).
2. You run commands; I write files and instructions.
3. On completion, message: `done <step id>` + requested proof.
4. I update **NOW**, checkboxes, and the log below.
5. No secrets in git or chat.
6. Prefer working proof over mock UI.

---

## Progress log

| Date | Step | Note |
|------|------|------|
| 2026-03-28 | — | Spec v1.0 written; app scaffold + UI shell. |
| 2026-03-28 | — | Modern website polish landed (Phase 1 partial). |
| 2026-03-28 | **0.1** | **Plan v1.1** — living tracker; roles; CI/CD → K8s → Terraform phases. |
| 2026-03-28 | **0.1** | **DONE** — origin `https://github.com/codewith1984/spark-quality-pipeline.git`; `main` in sync. |
| 2026-03-28 | **0.2** | **ACTIVE** — verify Docker, kubectl, kind, Helm, Terraform. |

---

## Quick commands (local app)

```bash
cd spark-quality-pipeline
npm install
npm run dev
npm run build
npm run lint
npm run typecheck
```

---

**You are here → Step 0.2 (Local DevOps tools).**  
When finished, reply: `done 0.2` + version lines (or errors) for Docker / kubectl / kind / Helm / Terraform.
