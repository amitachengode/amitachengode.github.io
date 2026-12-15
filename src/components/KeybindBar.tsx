import { useEffect } from 'react'
import { SECTIONS } from '../data/site'

interface KeybindBarProps {
  onReplay: () => void
}

export function KeybindBar({ onReplay }: KeybindBarProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      const num = parseInt(e.key, 10)
      if (num >= 1 && num <= SECTIONS.length) {
        document.getElementById(SECTIONS[num - 1].id)?.scrollIntoView({ behavior: 'smooth' })
      } else if (e.key.toLowerCase() === 'r') {
        onReplay()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onReplay])

  return (
    <div className="sticky bottom-0 z-50 border-t border-line bg-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto px-3 py-2 text-[11px]">
        {SECTIONS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })}
            className="flex min-h-9 shrink-0 items-center gap-1.5 border border-line px-2.5 text-dim transition-colors hover:border-lineactive hover:text-fg"
          >
            <span className="text-dim">[{i + 1}]</span> {s.label.toLowerCase()}
          </button>
        ))}
        <button
          type="button"
          onClick={onReplay}
          className="ml-auto flex min-h-9 shrink-0 items-center gap-1.5 border border-line px-2.5 text-dim transition-colors hover:border-lineactive hover:text-fg"
        >
          <span className="text-dim">[R]</span> replay
        </button>
      </div>
    </div>
  )
}
