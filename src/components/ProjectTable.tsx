import { useEffect } from 'react'
import clsx from 'clsx'
import type { Project } from '../types'
import { StreamText } from './StreamText'

const PROFILE_HANDLE = 'amitachengode'

const STATUS_STYLE: Record<string, string> = {
  SHIPPED: 'text-ok border-ok/50',
  LIVE: 'text-info border-info/50',
  READY: 'text-ok border-ok/50',
  ACTIVE: 'text-info border-info/50',
  CURRENT: 'text-info border-info/50',
  WIP: 'text-warn border-warn/50',
  ARCHIVED: 'text-dim border-archived/60',
  COMPLETED: 'text-dim border-archived/60',
}

function statusOf(p: Project) {
  return (p.status ?? (p.liveUrl ? 'LIVE' : 'SHIPPED')).toUpperCase()
}

function statusClass(p: Project) {
  return STATUS_STYLE[statusOf(p)] ?? 'text-dim border-lineactive'
}

function repoName(repoUrl: string) {
  return repoUrl.split('/').filter(Boolean).pop() ?? repoUrl
}

interface ProjectTableProps {
  projects: Project[]
  selected: number
  onSelect: (i: number) => void
  expandedId: string | null
  onToggle: (id: string) => void
  replayKey: number
}

export function ProjectTable({ projects, selected, onSelect, expandedId, onToggle, replayKey }: ProjectTableProps) {
  // j/k + arrows move selection, Enter toggles detail
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === 'j' || e.key === 'ArrowDown') {
        onSelect(Math.min(projects.length - 1, selected + 1))
        e.preventDefault()
      } else if (e.key === 'k' || e.key === 'ArrowUp') {
        onSelect(Math.max(0, selected - 1))
        e.preventDefault()
      } else if (e.key === 'Enter') {
        onToggle(projects[selected].id)
        e.preventDefault()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [projects, selected, onSelect, onToggle])

  return (
    <div className="border border-line bg-panel">
      {/* table header */}
      <div className="hidden grid-cols-[3rem_1fr_6rem_7rem_9rem] gap-3 border-b border-line px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-dim md:grid">
        <span>#</span>
        <span>name</span>
        <span>year</span>
        <span>status</span>
        <span className="text-right">links</span>
      </div>

      {projects.map((p, i) => {
        const open = expandedId === p.id
        const status = statusOf(p)
        return (
          <div key={p.id} className={clsx('border-b border-line last:border-b-0', i === selected && 'proj-row-selected')}>
            <button
              type="button"
              onClick={() => {
                onSelect(i)
                onToggle(p.id)
              }}
              aria-expanded={open}
              className="grid w-full grid-cols-[2rem_1fr_auto] items-baseline gap-x-3 px-4 py-3 text-left transition-colors hover:bg-panel2 md:grid-cols-[3rem_1fr_6rem_7rem_9rem]"
            >
              <span className="font-mono text-[11px] text-dim">{String(i + 1).padStart(2, '0')}</span>
              <span className="min-w-0">
                <span className="block truncate font-mono text-sm font-semibold text-fg">
                  {repoName(p.repoUrl)}
                </span>
                <span className="mt-0.5 block truncate text-xs text-dim">
                  <StreamText
                    key={`${p.id}-${replayKey}`}
                    text={p.description}
                    speed={4}
                    tickMs={14}
                    startWhenVisible
                    replayKey={replayKey}
                    className="inline"
                  />
                </span>
                <span className="mt-1 hidden truncate font-mono text-[10px] text-dim md:block">
                  {p.techStack.slice(0, 4).join(' · ')}
                </span>
              </span>
              <span className="hidden font-mono text-xs text-dim md:block">{p.updatedAt.slice(0, 4)}</span>
              <span className={clsx('hidden border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider md:inline-block', statusClass(p))}>
                {status}
              </span>
              <span className="flex items-center justify-end gap-3 font-mono text-[11px]">
                <span className="hidden text-ok md:inline">src↗</span>
                {p.liveUrl && <span className="hidden text-info md:inline">demo↗</span>}
                <span className={clsx('text-faint transition-transform', open && 'rotate-90')}>▸</span>
              </span>
            </button>

            {/* expanded detail */}
            {open && (
              <div className="border-t border-line bg-panel2 px-4 py-4">
                <div className="mb-3 flex flex-wrap items-center gap-4 font-mono text-[11px]">
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ok underline-offset-4 hover:underline"
                  >
                    github.com/{PROFILE_HANDLE}/{repoName(p.repoUrl)} ↗
                  </a>
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-info underline-offset-4 hover:underline"
                    >
                      live demo ↗
                    </a>
                  )}
                  <span className="ml-auto hidden text-dim sm:inline">tech: {p.techStack.join(' · ')}</span>
                </div>
                {p.notes && p.notes.length > 0 ? (
                  <ul className="space-y-1.5">
                    {p.notes.map((n, j) => (
                      <li key={j} className="flex gap-2 text-xs leading-relaxed text-dim">
                        <span className="text-faint" aria-hidden="true">├─</span>
                        <StreamText
                          key={`${p.id}-note-${j}-${replayKey}`}
                          text={n}
                          speed={5}
                          tickMs={10}
                          replayKey={replayKey}
                          className="flex-1"
                        />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-dim">// no architecture notes yet</p>
                )}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
