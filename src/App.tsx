import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react'

const navItems = [
  { href: '#pipeline', label: 'Pipeline' },
  { href: '#progress', label: 'Progress' },
  { href: '#stack', label: 'Stack' },
  { href: '#ops', label: 'Ops' },
] as const

type ItemState = 'done' | 'active' | 'next' | 'planned'
type GateState = 'ready' | 'pending' | 'blocked'
type SectionId = (typeof navItems)[number]['href']

const phases: ReadonlyArray<{
  id: string
  title: string
  detail: string
  state: ItemState
}> = [
  {
    id: '0',
    title: 'Foundation',
    detail: 'Scope, repo scaffold, local toolchain',
    state: 'done',
  },
  {
    id: '1',
    title: 'Website core',
    detail: 'Content system, polished UI, static deploy',
    state: 'done',
  },
  {
    id: '2',
    title: 'CI/CD pipeline',
    detail: 'Lint, typecheck, test, build, deploy on every push',
    state: 'active',
  },
  {
    id: '3',
    title: 'Kubernetes + Helm',
    detail: 'kind cluster, chart, kubectl docs',
    state: 'planned',
  },
  {
    id: '4',
    title: 'Testing depth',
    detail: 'Blocking quality gates + project docs',
    state: 'planned',
  },
  {
    id: '5',
    title: 'Polish + signal',
    detail: 'Case study, release tag, public proof',
    state: 'planned',
  },
]

const doneItems = [
  {
    title: 'Project identity locked',
    detail: 'SPARK name, scope, and zero-cost constraint.',
  },
  {
    title: 'Website live on GitHub Pages',
    detail: 'React + TypeScript site deployed and public.',
  },
  {
    title: 'CI quality pipeline',
    detail: 'Lint, typecheck, test, build on every push/PR.',
  },
  {
    title: 'Trivy filesystem scan',
    detail: 'CRITICAL/HIGH dependency scan gates the pipeline.',
  },
] as const

const nextItems = [
  {
    title: 'Multi-stage Docker image',
    detail: 'Package the static site for registry push.',
  },
  {
    title: 'GHCR push from CI',
    detail: 'SHA-tagged images to ghcr.io/codewith1984/...',
  },
  {
    title: 'kind + Helm deploy',
    detail: 'Local Kubernetes path with the chart release.',
  },
  {
    title: 'Deeper test suite',
    detail: 'Vitest + blocking quality checks beyond smoke.',
  },
] as const

const flowSteps = [
  { name: 'Scan', detail: 'Lint · typecheck · Trivy', icon: '01' },
  { name: 'Package', detail: 'Multi-stage Docker image', icon: '02' },
  { name: 'Automate', detail: 'GitHub Actions on every PR', icon: '03' },
  { name: 'Release', detail: 'SHA-tagged registry push', icon: '04' },
  { name: 'Kubernetes', detail: 'Helm deploy to kind', icon: '05' },
] as const

const gates: ReadonlyArray<{ name: string; state: GateState; tip: string }> = [
  { name: 'Lint', state: 'ready', tip: 'Oxlint in CI on every push/PR' },
  { name: 'Typecheck', state: 'ready', tip: 'tsc in CI on every push/PR' },
  { name: 'Tests', state: 'ready', tip: 'npm test wired in CI (smoke for now)' },
  { name: 'Trivy', state: 'ready', tip: 'fs scan fails on CRITICAL/HIGH' },
  { name: 'Docker', state: 'pending', tip: 'Pending multi-stage image build' },
  { name: 'Helm', state: 'pending', tip: 'Pending chart release' },
  { name: 'Deploy', state: 'pending', tip: 'Pending kind deploy' },
]

const stack = [
  {
    layer: 'Frontend',
    tool: 'React + TypeScript + Tailwind',
    blurb: 'This site is the main artifact — it explains the system.',
  },
  {
    layer: 'CI/CD',
    tool: 'GitHub Actions',
    blurb: 'Every push will run the full quality path.',
  },
  {
    layer: 'Security',
    tool: 'Trivy',
    blurb: 'Dependency and image scans gate the release.',
  },
  {
    layer: 'Container',
    tool: 'Docker',
    blurb: 'Reproducible package of the static site.',
  },
  {
    layer: 'Packaging',
    tool: 'Helm',
    blurb: 'Production-like release chart.',
  },
  {
    layer: 'Orchestration',
    tool: 'kind',
    blurb: 'Real Kubernetes. Zero cloud bill.',
  },
] as const

const kubectlPreview = [
  { cmd: 'kubectl get pods,svc,deploy', why: 'See what is running' },
  { cmd: 'kubectl rollout status deploy/spark', why: 'Wait for a healthy rollout' },
  { cmd: 'kubectl logs -f deploy/spark', why: 'Follow runtime output' },
  { cmd: 'kubectl port-forward svc/spark 8080:80', why: 'Open the site locally' },
] as const

const k8sItems = [
  'kind cluster create / delete path',
  'Helm chart: Deployment + Service + probes',
  'Image tag from CI (Git SHA)',
  'helm upgrade --install as the release path',
  'Verify with get, logs, port-forward',
  'Simple Helm rollback note',
] as const

const badges = [
  { label: 'build', value: 'local', tone: 'ok' as const },
  { label: 'lint', value: 'ready', tone: 'ok' as const },
  { label: 'typecheck', value: 'ready', tone: 'ok' as const },
  { label: 'trivy', value: 'pending', tone: 'wait' as const },
  { label: 'deploy', value: 'pending', tone: 'wait' as const },
]

const audience = ['Staff / Senior SDET', 'Quality Engineering', 'Platform-minded engineers']
const outOfScope = ['No paid cloud K8s', 'No auth / user data', 'No feature theater']

const archNodes = [
  { id: 'git', label: 'Git push', sub: 'PR / main' },
  { id: 'ci', label: 'Actions', sub: 'quality jobs' },
  { id: 'reg', label: 'Registry', sub: 'SHA tag' },
  { id: 'helm', label: 'Helm', sub: 'upgrade' },
  { id: 'kind', label: 'kind', sub: 'running pod' },
] as const

const ciJobs = [
  { name: 'lint', time: '12s', state: 'pass' as const },
  { name: 'typecheck', time: '18s', state: 'pass' as const },
  { name: 'test', time: '—', state: 'queued' as const },
  { name: 'trivy', time: '—', state: 'queued' as const },
  { name: 'docker', time: '—', state: 'queued' as const },
]

function stateStyles(state: ItemState) {
  if (state === 'done') {
    return {
      label: 'Done',
      badge: 'border-accent/20 bg-accent-soft text-accent',
      dot: 'bg-accent',
      card: 'border-border bg-surface hover:border-border-bright',
      edge: 'bg-accent',
    }
  }
  if (state === 'active') {
    return {
      label: 'In progress',
      badge: 'border-accent/25 bg-accent-soft text-accent',
      dot: 'bg-accent live-dot',
      card: 'border-accent/25 bg-surface-2',
      edge: 'bg-accent',
    }
  }
  if (state === 'next') {
    return {
      label: 'Next',
      badge: 'border-info/20 bg-info-soft text-info',
      dot: 'bg-info',
      card: 'border-border bg-surface hover:border-border-bright',
      edge: 'bg-info',
    }
  }
  return {
    label: 'Planned',
    badge: 'border-border bg-bg-elevated text-muted',
    dot: 'bg-border-bright',
    card: 'border-border/70 bg-bg-elevated/70',
    edge: 'bg-border-bright',
  }
}

function gateStyles(state: GateState) {
  if (state === 'ready') {
    return {
      label: 'Ready',
      className: 'border-accent/20 bg-accent-soft text-accent',
      mark: '✓',
    }
  }
  if (state === 'blocked') {
    return {
      label: 'Blocked',
      className: 'border-warn/20 bg-warn-soft text-warn',
      mark: '!',
    }
  }
  return {
    label: 'Pending',
    className: 'border-border bg-bg-elevated text-muted',
    mark: '○',
  }
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
  const [activeSection, setActiveSection] = useState<SectionId>('#pipeline')

  const activePhase = phases.find((phase) => phase.state === 'active') ?? phases[0]
  const nextPhase = phases.find((phase) => phase.state === 'next')
  const readyGates = gates.filter((gate) => gate.state === 'ready').length

  const progressPct = useMemo(() => {
    const weights: Record<ItemState, number> = {
      done: 1,
      active: 0.45,
      next: 0.12,
      planned: 0,
    }
    const total = phases.reduce((sum, phase) => sum + weights[phase.state], 0)
    return Math.round((total / phases.length) * 100)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const ids = navItems.map((item) => item.href.slice(1))
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node))

    if (nodes.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const top = visible[0]
        if (top?.target.id) {
          setActiveSection(`#${top.target.id}` as SectionId)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.15, 0.4, 0.7] },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const headerClass =
    scrolled || menuOpen
      ? 'border-border/80 bg-bg/88 backdrop-blur-2xl'
      : 'border-transparent bg-bg/35 backdrop-blur-md'

  return (
    <div className="relative min-h-svh">
      <a
        href="#main"
        className="absolute left-4 top-4 z-50 -translate-y-16 rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-bg transition focus:translate-y-0"
      >
        Skip to content
      </a>

      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="mesh-grid absolute inset-0 opacity-80" />
        <div className="absolute left-1/2 top-0 h-[460px] w-[780px] -translate-x-1/2 rounded-full bg-accent/[0.04] blur-[110px]" />
      </div>

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-200 ${headerClass}`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="group min-w-0 no-underline">
            <span className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-accent/25 bg-accent-soft font-mono text-[10px] font-semibold text-accent">
                S
              </span>
              <span className="text-[13px] font-semibold tracking-[0.14em] text-white transition group-hover:text-accent">
                SPARK
              </span>
            </span>
            <span className="mt-1 block max-w-[14rem] pl-9 text-[10px] leading-snug text-muted sm:max-w-xl sm:text-[11px]">
              Self-documenting Pipeline for Automated Release on Kubernetes
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {navItems.map((item) => {
              const active = activeSection === item.href
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-1.5 text-[13px] no-underline transition-colors ${
                    active
                      ? 'bg-surface-2 text-white'
                      : 'text-muted hover:bg-surface-2 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              className="hidden rounded-lg border border-border bg-surface px-3 py-1.5 text-[12px] text-text-dim no-underline transition hover:border-border-bright hover:bg-surface-2 hover:text-white sm:inline-flex"
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-text-dim transition hover:border-border-bright hover:text-white lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>

        <div className="border-t border-border/60 bg-bg-elevated/55">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2 text-[11px] text-muted sm:px-6 sm:text-xs">
            <span className="inline-flex items-center gap-1.5 text-text-dim">
              <span className="h-1.5 w-1.5 rounded-full bg-accent live-dot" />
              Phase {activePhase.id}/5 · {activePhase.title}
            </span>
            <span className="hidden text-border-bright sm:inline">·</span>
            <span className="font-mono text-[11px] text-text-dim">{progressPct}%</span>
            <span className="hidden text-border-bright sm:inline">·</span>
            <span>
              Next: <span className="text-text-dim">{nextPhase?.title ?? 'Release polish'}</span>
            </span>
          </div>
        </div>

        {menuOpen ? (
          <div
            id="mobile-nav"
            className="border-t border-border bg-bg/95 px-4 py-3 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-3 text-sm text-text-dim no-underline transition hover:bg-surface-2 hover:text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        ) : null}
      </header>

      <main id="main">
        <section
          id="top"
          className="relative mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16"
        >
          <div className="grid items-start gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3 py-1 text-[11px] text-muted panel-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-accent live-dot" />
                Self-documenting release pipeline
              </div>

              <h1 className="mt-6 max-w-xl text-[2.4rem] font-semibold leading-[1.04] tracking-tight text-white sm:text-[3.1rem] sm:leading-[1.02]">
                Quality that ships
                <span className="block bg-gradient-to-r from-white via-white to-accent bg-clip-text text-transparent">
                  itself.
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted sm:text-base">
                <span className="font-medium text-text-dim">SPARK</span> turns every push into a
                clear path: scan, package, automate, release, and deploy with Helm on kind — at zero
                ongoing cost.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {audience.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#pipeline"
                  className="accent-glow inline-flex items-center justify-center rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-bg no-underline transition hover:bg-accent-dim"
                >
                  View pipeline
                </a>
                <a
                  href="#progress"
                  className="inline-flex items-center justify-center rounded-xl border border-border bg-surface px-5 py-2.5 text-sm text-text-dim no-underline transition hover:border-border-bright hover:bg-surface-2 hover:text-white"
                >
                  See progress
                </a>
              </div>

              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-2.5 sm:gap-3">
                <Metric label="Cost" value="$0 / mo" />
                <Metric label="Health" value={`${readyGates}/${gates.length}`} hint="gates" />
                <Metric label="Progress" value={`${progressPct}%`} />
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {badges.map((badge) => (
                  <span
                    key={badge.label}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[10px] ${
                      badge.tone === 'ok'
                        ? 'border-accent/20 bg-accent-soft text-accent'
                        : 'border-border bg-bg-elevated text-muted'
                    }`}
                  >
                    <span className="text-muted">{badge.label}</span>
                    <span>{badge.value}</span>
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {outOfScope.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border/80 bg-bg-elevated/60 px-2.5 py-1 text-[11px] text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <aside className="space-y-4">
              <TiltCard className="panel relative overflow-hidden rounded-2xl border border-border bg-surface">
                <div className="absolute inset-x-0 top-0 h-px shimmer-line" />

                <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
                  <div>
                    <p className="text-sm font-medium text-white">System status</p>
                    <p className="mt-0.5 text-xs text-muted">Live board · tilt on hover</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent-soft px-2.5 py-1 font-mono text-[10px] tracking-wide text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent live-dot" />
                    LIVE
                  </span>
                </div>

                <div className="grid gap-5 px-5 py-5 sm:grid-cols-[auto_1fr] sm:items-center">
                  <ProgressRing value={progressPct} />
                  <div className="space-y-3.5">
                    <StatusRow
                      label="Current phase"
                      value={`${activePhase.title} (${activePhase.id})`}
                    />
                    <StatusRow
                      label="Pipeline health"
                      value={`${readyGates}/${gates.length} gates ready`}
                    />
                    <StatusRow label="Last shipped" value="Modern product UI shell" />
                    <StatusRow
                      label="Next blocker"
                      value="GitHub remote + CI"
                      valueClass="text-info"
                    />
                  </div>
                </div>

                <div className="border-t border-border bg-bg-elevated/40 px-5 py-4">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
                      Quality gates
                    </p>
                    <p className="font-mono text-[11px] text-muted">
                      {readyGates} ready · {gates.length - readyGates} pending
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {gates.map((gate) => {
                      const styles = gateStyles(gate.state)
                      return (
                        <span
                          key={gate.name}
                          title={gate.tip}
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[10px] sm:text-[11px] ${styles.className}`}
                        >
                          <span aria-hidden>{styles.mark}</span>
                          {gate.name}
                        </span>
                      )
                    })}
                  </div>
                </div>
              </TiltCard>

              <TiltCard
                className="panel-soft overflow-hidden rounded-2xl border border-border bg-surface"
                maxTilt={6}
              >
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="flex gap-1" aria-hidden>
                      <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                      <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                      <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                    </span>
                    <p className="text-xs text-muted">ci.yml · pull_request</p>
                  </div>
                  <span className="rounded-full border border-border bg-bg-elevated px-2 py-0.5 font-mono text-[10px] text-muted">
                    preview
                  </span>
                </div>
                <div className="space-y-2 px-4 py-3">
                  {ciJobs.map((job) => (
                    <div
                      key={job.name}
                      className="flex items-center justify-between gap-3 text-[12px]"
                    >
                      <span className="inline-flex items-center gap-2 font-mono text-text-dim">
                        <span className={job.state === 'pass' ? 'text-accent' : 'text-muted'}>
                          {job.state === 'pass' ? '✓' : '○'}
                        </span>
                        {job.name}
                      </span>
                      <span className="font-mono text-[11px] text-muted">{job.time}</span>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </aside>
          </div>
        </section>

        <RevealSection className="border-t border-border/70">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Architecture</p>
                <h2 className="mt-1 text-lg font-semibold text-white sm:text-xl">
                  Commit to cluster in one glance
                </h2>
              </div>
              <p className="text-sm text-muted">The proof path this site will document end-to-end.</p>
            </div>

            <div className="panel-soft overflow-x-auto rounded-2xl border border-border bg-surface/80 p-4 sm:p-5">
              <div className="flex min-w-[640px] items-stretch gap-2">
                {archNodes.map((node, index) => {
                  const showArrow = index !== archNodes.length - 1
                  return (
                    <div key={node.id} className="flex flex-1 items-center gap-2">
                      <div className="w-full rounded-xl border border-border bg-bg-elevated px-3 py-3 transition hover:border-border-bright">
                        <p className="font-mono text-[10px] text-muted">
                          {String(index + 1).padStart(2, '0')}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-white">{node.label}</p>
                        <p className="mt-0.5 text-xs text-muted">{node.sub}</p>
                      </div>
                      {showArrow ? (
                        <span className="shrink-0 font-mono text-muted" aria-hidden>
                          {'->'}
                        </span>
                      ) : null}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </RevealSection>

        <RevealSection id="pipeline" className="border-t border-border/70">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <SectionHeader
              eyebrow="Pipeline"
              title="One path from commit to cluster"
              lead="A single release story — no duplicate diagrams. Focus a step to inspect it."
            />

            <div className="mt-10 hidden lg:block">
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute left-[6%] right-[6%] top-[34px] h-px bg-gradient-to-r from-border via-border-bright to-border"
                />
                <div className="grid grid-cols-5 gap-3">
                  {flowSteps.map((step, index) => {
                    const isActive = activeStep === index
                    return (
                      <button
                        key={step.name}
                        type="button"
                        onMouseEnter={() => setActiveStep(index)}
                        onFocus={() => setActiveStep(index)}
                        onClick={() => setActiveStep(index)}
                        className={`group relative rounded-2xl border p-4 text-left transition duration-300 ${
                          isActive
                            ? 'z-10 -translate-y-1 scale-[1.02] border-border-bright bg-surface-2 panel'
                            : 'border-border bg-surface hover:-translate-y-0.5 hover:border-border-bright hover:bg-surface-2'
                        }`}
                      >
                        <span
                          className={`mb-4 flex h-11 w-11 items-center justify-center rounded-full border font-mono text-[11px] transition ${
                            isActive
                              ? 'border-accent/35 bg-accent-soft text-accent'
                              : 'border-border bg-bg-elevated text-muted group-hover:text-text-dim'
                          }`}
                        >
                          {step.icon}
                        </span>
                        <h3 className="text-sm font-semibold text-white">{step.name}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">{step.detail}</p>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-2.5 lg:hidden">
              {flowSteps.map((step) => (
                <div
                  key={step.name}
                  className="flex gap-3.5 rounded-2xl border border-border bg-surface p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-bg-elevated font-mono text-[11px] text-muted">
                    {step.icon}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{step.name}</h3>
                    <p className="mt-1 text-xs text-muted">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="panel-soft mt-8 overflow-x-auto rounded-2xl border border-border bg-bg-elevated/80 px-4 py-3.5">
              <p className="mb-1.5 text-[10px] uppercase tracking-[0.16em] text-muted">
                Release path
              </p>
              <code className="block whitespace-nowrap font-mono text-[12px] text-text-dim sm:text-[13px]">
                commit -&gt; lint/typecheck -&gt; test -&gt; trivy -&gt; docker build/push -&gt; helm
                upgrade -&gt; running pod
              </code>
            </div>
          </div>
        </RevealSection>

        <RevealSection id="progress" className="border-t border-border/70">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <SectionHeader
              eyebrow="Progress"
              title="Where the project stands"
              lead="Phases, finished work, and what’s next — one board, easy to scan."
            />

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {phases.map((phase) => {
                const styles = stateStyles(phase.state)
                return (
                  <article
                    key={phase.id}
                    className={`relative overflow-hidden rounded-2xl border p-5 transition duration-200 hover:-translate-y-0.5 ${styles.card}`}
                  >
                    <span
                      aria-hidden
                      className={`absolute inset-y-3 left-0 w-0.5 rounded-full ${styles.edge}`}
                    />
                    <div className="flex items-center justify-between gap-3 pl-2">
                      <p className="font-mono text-[10px] tracking-[0.14em] text-muted">
                        PHASE {phase.id}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] ${styles.badge}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
                        {styles.label}
                      </span>
                    </div>
                    <h3 className="mt-3 pl-2 text-[15px] font-semibold text-white">
                      {phase.title}
                    </h3>
                    <p className="mt-1.5 pl-2 text-sm leading-relaxed text-muted">{phase.detail}</p>
                  </article>
                )
              })}
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <BoardColumn
                title="Done"
                subtitle="Shipped and pointable"
                tone="accent"
                items={doneItems}
              />
              <BoardColumn
                title="Next"
                subtitle="Turns the board into proof"
                tone="info"
                items={nextItems}
              />
            </div>
          </div>
        </RevealSection>

        <RevealSection id="stack" className="border-t border-border/70">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <SectionHeader
              eyebrow="Stack"
              title="Tools with a clear job"
              lead="The website is the primary artifact. Pipeline quality beats feature theater."
            />
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {stack.map((item) => (
                <article
                  key={item.layer}
                  className="group rounded-2xl border border-border bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-border-bright hover:bg-surface-2 hover:shadow-[0_22px_44px_rgba(0,0,0,0.35)]"
                >
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">{item.layer}</p>
                  <h3 className="mt-3 text-[15px] font-semibold text-white">{item.tool}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.blurb}</p>
                </article>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection id="ops" className="border-t border-border/70">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <SectionHeader
              eyebrow="Ops"
              title="Kubernetes without the cloud bill"
              lead="kind for a real cluster. Helm for production-like packaging. Copy commands when you need them."
            />

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-white">Platform checklist</h3>
                <ul className="mt-4 space-y-2">
                  {k8sItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text-dim transition hover:border-border-bright"
                    >
                      <span className="mt-0.5 font-mono text-accent" aria-hidden>
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">Essential kubectl</h3>
                <div className="mt-4 space-y-2">
                  {kubectlPreview.map((row) => (
                    <CopyCommand key={row.cmd} cmd={row.cmd} why={row.why} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="border-t border-border/70">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <TiltCard
              className="panel relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-10 sm:px-10"
              maxTilt={4}
            >
              <div
                aria-hidden
                className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
              />
              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-xl">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Next up</p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Wire the repo. Prove the pipeline.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    Push to GitHub, turn on Actions, and the board becomes real evidence — not just a
                    plan.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#progress"
                    className="inline-flex items-center justify-center rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-bg no-underline transition hover:bg-accent-dim"
                  >
                    Review next work
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-xl border border-border bg-bg-elevated px-5 py-2.5 text-sm text-text-dim no-underline transition hover:border-border-bright hover:text-white"
                  >
                    Open GitHub
                  </a>
                </div>
              </div>
            </TiltCard>
          </div>
        </RevealSection>
      </main>

      <footer className="border-t border-border/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.14em] text-white">SPARK</p>
            <p className="mt-1 max-w-md text-sm text-muted">
              Self-documenting Pipeline for Automated Release on Kubernetes
            </p>
            <p className="mt-2 text-xs text-muted">
              Built in public · quality pipeline · $0 / mo · {new Date().getFullYear()}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="no-underline transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <span className="text-border-bright">|</span>
            <span className="font-mono text-[10px] tracking-wide text-muted">
              Scan -&gt; Package -&gt; Automate -&gt; Release -&gt; K8s
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}

function RevealSection({
  id,
  className = '',
  children,
}: {
  id?: string
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLElement | null>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (reduced) {
      node.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.classList.add('is-visible')
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [reduced])

  return (
    <section id={id} ref={ref} className={`reveal ${className}`.trim()}>
      {children}
    </section>
  )
}

function TiltCard({
  children,
  className = '',
  maxTilt = 8,
}: {
  children: ReactNode
  className?: string
  maxTilt?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  const onMove = useCallback(
    (event: ReactMouseEvent<HTMLDivElement>) => {
      if (reducedMotion) return
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width
      const py = (event.clientY - rect.top) / rect.height
      const tiltY = (px - 0.5) * (maxTilt * 2)
      const tiltX = (0.5 - py) * (maxTilt * 1.6)
      el.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`)
      el.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`)
      el.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`)
      el.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`)
      el.style.setProperty('--glare-o', '1')
    },
    [maxTilt, reducedMotion],
  )

  const onLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--tilt-x', '0deg')
    el.style.setProperty('--tilt-y', '0deg')
    el.style.setProperty('--glare-o', '0')
  }, [])

  return (
    <div className="perspective-scene">
      <div
        ref={ref}
        className={`tilt-card relative ${className}`}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {children}
        <div aria-hidden className="tilt-glare absolute inset-0 rounded-[inherit]" />
      </div>
    </div>
  )
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] text-text-dim">
      {children}
    </span>
  )
}

function Metric({
  label,
  value,
  hint,
}: {
  label: string
  value: string
  hint?: string
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface/90 px-3 py-3 panel-soft">
      <dt className="text-[10px] uppercase tracking-[0.12em] text-muted">{label}</dt>
      <dd className="mt-1.5 text-sm font-semibold tracking-tight text-white">
        {value}
        {hint ? <span className="ml-1 text-[11px] font-normal text-muted">{hint}</span> : null}
      </dd>
    </div>
  )
}

function StatusRow({
  label,
  value,
  valueClass = 'text-white',
}: {
  label: string
  value: string
  valueClass?: string
}) {
  return (
    <div className="flex items-start justify-between gap-3 text-[13px]">
      <span className="text-muted">{label}</span>
      <span className={`max-w-[62%] text-right font-medium leading-snug ${valueClass}`}>
        {value}
      </span>
    </div>
  )
}

function ProgressRing({ value }: { value: number }) {
  const size = 92
  const stroke = 7
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (value / 100) * circumference

  return (
    <div className="relative mx-auto h-[92px] w-[92px] shrink-0 sm:mx-0">
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-border"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="text-accent transition-[stroke-dashoffset] duration-700 ease-out"
          style={{ '--ring-circ': circumference } as CSSProperties}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-sm font-semibold text-white">{value}%</span>
        <span className="text-[9px] uppercase tracking-wider text-muted">done</span>
      </div>
    </div>
  )
}

function BoardColumn({
  title,
  subtitle,
  tone,
  items,
}: {
  title: string
  subtitle: string
  tone: 'accent' | 'info'
  items: ReadonlyArray<{ title: string; detail: string }>
}) {
  const edge = tone === 'accent' ? 'bg-accent/80' : 'bg-info/80'
  const dot = tone === 'accent' ? 'bg-accent' : 'bg-info'

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        <span className="text-xs text-muted">{subtitle}</span>
      </div>
      <div className="space-y-2.5">
        {items.map((item) => (
          <article
            key={item.title}
            className="relative overflow-hidden rounded-xl border border-border bg-surface p-4 transition hover:-translate-y-0.5 hover:border-border-bright"
          >
            <span aria-hidden className={`absolute inset-y-3 left-0 w-0.5 rounded-full ${edge}`} />
            <h4 className="pl-2 text-sm font-medium text-white">{item.title}</h4>
            <p className="mt-1 pl-2 text-sm leading-relaxed text-muted">{item.detail}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

function CopyCommand({ cmd, why }: { cmd: string; why: string }) {
  const [copied, setCopied] = useState(false)

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(cmd)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <article className="rounded-xl border border-border bg-surface p-4 transition hover:border-border-bright hover:bg-surface-2">
      <div className="flex items-start justify-between gap-3">
        <code className="block overflow-x-auto font-mono text-[12px] text-text-dim sm:text-[13px]">
          {cmd}
        </code>
        <button
          type="button"
          onClick={onCopy}
          className="shrink-0 rounded-md border border-border px-2 py-1 text-[10px] text-muted transition hover:border-border-bright hover:text-white"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <p className="mt-2 text-sm text-muted">{why}</p>
    </article>
  )
}

function SectionHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string
  title: string
  lead: string
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-[1.85rem]">
        {title}
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-muted sm:text-base">{lead}</p>
    </div>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      {open ? (
        <path
          d="M4.5 4.5l9 9M13.5 4.5l-9 9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M3 5.25h12M3 9h12M3 12.75h12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return reduced
}

export default App
