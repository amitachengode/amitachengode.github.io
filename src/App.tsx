import { useCallback, useEffect, useState, type ReactNode } from 'react'
import clsx from 'clsx'
import projectsData from './data/projects.json'
import {
  PROFILE,
  SECTIONS,
  STACK,
  EXPERIENCE,
  CONTACT_LINKS,
} from './data/site'
import type { Project } from './types'
import { StreamText } from './components/StreamText'
import { StatusBar } from './components/StatusBar'
import { KeybindBar } from './components/KeybindBar'
import { ProjectTable } from './components/ProjectTable'
import { MailIcon, ArrowIcon } from './components/icons'

const projects = projectsData as Project[]

const SECTION_INTRO: Record<string, string> = {
  identity: 'Student engineer working on applied AI systems — from RAG pipelines to desktop tools.',
  projects: 'Public repositories, synced from GitHub. Select a row for architecture notes; j/k to move, Enter to expand.',
  stack: 'Primary tools in bright text, supporting tools muted. Grouped by domain.',
  experience: 'Chronological log of roles and shipped work.',
  contact: 'One-click email copy or send a message directly.',
}

function Pane({
  section,
  children,
  className,
}: {
  section: (typeof SECTIONS)[number]
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-heading`}
      className={clsx('scroll-mt-14 border border-line bg-panel', className)}
    >
      <header className="flex items-center justify-between gap-4 border-b border-line bg-panel2 px-4 py-2">
        <h2
          id={`${section.id}-heading`}
          className="font-mono text-xs font-bold tracking-widest text-fg"
        >
          <span className="text-ok">[{section.index}]</span> {section.label}
        </h2>
        <span className="font-mono text-[10px] text-faint">{section.path}</span>
      </header>
      <div className="p-4 md:p-5">{children}</div>
    </section>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border border-line bg-ink px-3 py-2.5">
      <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-dim">{label}</p>
      <div className="text-sm text-dim">{children}</div>
    </div>
  )
}

function CopyEmail() {
  const [state, setState] = useState<'READY' | 'COPIED'>('READY')
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(PROFILE.email)
          setState('COPIED')
          setTimeout(() => setState('READY'), 1600)
        } catch {
          window.location.href = `mailto:${PROFILE.email}`
        }
      }}
      className={clsx(
        'flex min-h-10 items-center gap-2 border px-4 font-mono text-xs font-semibold transition-colors',
        state === 'COPIED'
          ? 'border-ok bg-ok/10 text-ok'
          : 'border-lineactive text-dim hover:border-ok hover:text-ok'
      )}
    >
      <MailIcon size={13} />
      [{state}]
    </button>
  )
}

export default function App() {
  const [activeId, setActiveId] = useState('identity')
  const [replayKey, setReplayKey] = useState(0)
  const [selected, setSelected] = useState(0)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  // Scroll-spy for the status bar path
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      { rootMargin: '-20% 0px -70% 0px' }
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const replay = useCallback(() => setReplayKey((k) => k + 1), [])
  const toggleProject = useCallback(
    (id: string) => setExpandedId((cur) => (cur === id ? null : id)),
    []
  )

  return (
    <div className="flex min-h-screen flex-col bg-ink font-mono text-fg">
      <a href="#main" className="skip-link">
        [skip to content]
      </a>

      <StatusBar activeId={activeId} />

      <main id="main" className="mx-auto w-full max-w-5xl flex-1 space-y-8 px-4 py-8">
        {/* ── IDENTITY ─────────────────────────── */}
        <Pane section={SECTIONS[0]}>
          <div className="mb-4">
            <StreamText
              text={SECTION_INTRO.identity}
              speed={4}
              tickMs={14}
              replayKey={replayKey}
              className="text-sm text-dim"
            />
          </div>
          <h1 className="mb-1 text-2xl font-bold tracking-tight text-fg md:text-3xl">
            {PROFILE.name}
          </h1>
          <p className="mb-6 font-mono text-xs text-dim">@{PROFILE.handle}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="summary">
              <StreamText
                text={PROFILE.summary}
                speed={4}
                tickMs={12}
                startDelay={200}
                replayKey={replayKey}
                className="block"
              />
            </Field>
            <Field label="location">{PROFILE.location}</Field>
            <Field label="github">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ok underline-offset-4 hover:underline"
              >
                github.com/{PROFILE.handle} ↗
              </a>
            </Field>
            <Field label="email">
              <span className="flex flex-wrap items-center gap-3">
                <span className="text-dim">{PROFILE.email}</span>
                <CopyEmail />
              </span>
            </Field>
            <Field label="resume">
              <span className="text-dim">TODO: add resume URL</span>
            </Field>
          </div>
        </Pane>

        {/* ── PROJECTS ─────────────────────────── */}
        <Pane section={SECTIONS[1]}>
          <div className="mb-4">
            <StreamText
              text={SECTION_INTRO.projects}
              speed={4}
              tickMs={14}
              replayKey={replayKey}
              className="text-sm text-dim"
            />
          </div>
          <ProjectTable
            projects={projects}
            selected={selected}
            onSelect={setSelected}
            expandedId={expandedId}
            onToggle={toggleProject}
            replayKey={replayKey}
          />
        </Pane>

        {/* ── STACK ────────────────────────────── */}
        <Pane section={SECTIONS[2]}>
          <div className="mb-4">
            <StreamText
              text={SECTION_INTRO.stack}
              speed={4}
              tickMs={14}
              replayKey={replayKey}
              className="text-sm text-dim"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {STACK.map((group) => (
              <div key={group.title} className="border border-line bg-ink p-3">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-dim">
                  {group.title}
                </p>
                <p className="text-sm">
                  {group.primary.map((t, i) => (
                    <span key={t}>
                      <span className="text-fg">{t}</span>
                      {i < group.primary.length - 1 && <span className="text-faint"> · </span>}
                    </span>
                  ))}
                </p>
                <p className="mt-1.5 text-xs">
                  {group.secondary.map((t, i) => (
                    <span key={t}>
                      <span className="text-dim">{t}</span>
                      {i < group.secondary.length - 1 && <span className="text-faint"> · </span>}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </Pane>

        {/* ── EXPERIENCE ───────────────────────── */}
        <Pane section={SECTIONS[3]}>
          <div className="mb-4">
            <StreamText
              text={SECTION_INTRO.experience}
              speed={4}
              tickMs={14}
              replayKey={replayKey}
              className="text-sm text-dim"
            />
          </div>
          <div className="border border-line bg-ink">
            <div className="hidden grid-cols-[7rem_1fr_1fr_2fr_6rem] gap-3 border-b border-line px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-dim md:grid">
              <span>period</span>
              <span>role</span>
              <span>org</span>
              <span>summary</span>
              <span className="text-right">status</span>
            </div>
            {EXPERIENCE.map((e, i) => (
              <div
                key={i}
                className="grid grid-cols-1 gap-1 border-b border-line px-3 py-3 last:border-b-0 md:grid-cols-[7rem_1fr_1fr_2fr_6rem] md:items-baseline md:gap-3"
              >
                <span className="font-mono text-[11px] text-dim">{e.period}</span>
                <span className="text-sm font-semibold text-fg">{e.role}</span>
                <span className="text-xs text-dim">{e.org}</span>
                <span className="text-xs leading-relaxed text-dim">
                  <StreamText
                    key={`${i}-${replayKey}`}
                    text={e.summary}
                    speed={5}
                    tickMs={12}
                    replayKey={replayKey}
                  />
                </span>
                <span
                  className={clsx(
                    'justify-self-start border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider md:justify-self-end',
                    e.status === 'ACTIVE' && 'border-info/50 text-info',
                    e.status === 'WIP' && 'border-warn/50 text-warn',
                    e.status === 'SHIPPED' && 'border-ok/50 text-ok',
                    e.status === 'COMPLETED' && 'border-archived/60 text-dim'
                  )}
                >
                  {e.status}
                </span>
              </div>
            ))}
          </div>
        </Pane>

        {/* ── CONTACT ──────────────────────────── */}
        <Pane section={SECTIONS[4]}>
          <div className="mb-4">
            <StreamText
              text={SECTION_INTRO.contact}
              speed={4}
              tickMs={14}
              replayKey={replayKey}
              className="text-sm text-dim"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="email">
              <span className="flex flex-wrap items-center gap-3">
                <span>{PROFILE.email}</span>
                <CopyEmail />
              </span>
            </Field>
            {CONTACT_LINKS.filter((l) => l.external).map((l) => (
              <Field key={l.label} label={l.label.toLowerCase()}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ok underline-offset-4 hover:underline"
                >
                  {l.href.replace('https://', '')} <ArrowIcon size={12} />
                </a>
              </Field>
            ))}
          </div>
          <form
            className="mt-4 flex flex-col gap-2 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault()
              const data = new FormData(e.currentTarget)
              const msg = String(data.get('msg') ?? '')
              window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent('Portfolio contact')}${msg ? `&body=${encodeURIComponent(msg)}` : ''}`
            }}
          >
            <label htmlFor="msg" className="sr-only">
              Message
            </label>
            <input
              id="msg"
              name="msg"
              type="text"
              placeholder="type a message..."
              className="min-h-10 flex-1 border border-lineactive bg-ink px-3 font-mono text-sm text-fg placeholder:text-dim focus:border-ok focus:outline-none"
            />
            <button
              type="submit"
              className="flex min-h-10 items-center justify-center gap-2 border border-ok bg-ok/10 px-4 font-mono text-xs font-bold text-ok transition-colors hover:bg-ok hover:text-ink"
            >
              send_message <ArrowIcon size={12} />
            </button>
          </form>
        </Pane>
      </main>

      <KeybindBar onReplay={replay} />
    </div>
  )
}
