import { useEffect, useState } from 'react'
import { PROFILE, SECTIONS } from '../data/site'

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(t)
  }, [])
  return (
    <span className="tabular-nums text-dim">
      {now.toLocaleTimeString('en-GB', { hour12: false })}
    </span>
  )
}

export function StatusBar({ activeId }: { activeId: string }) {
  const active = SECTIONS.find((s) => s.id === activeId) ?? SECTIONS[0]
  return (
    <div className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-10 max-w-5xl items-center justify-between gap-4 px-4 text-xs">
        <div className="flex min-w-0 items-center gap-2 truncate">
          <span className="shrink-0 text-ok">{PROFILE.handle}@portfolio</span>
          <span className="text-faint">:~$</span>
          <span className="truncate text-dim">cd {active.path}</span>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          <span className="hidden items-center gap-1.5 text-ok sm:flex">
            <span className="tui-blink inline-block h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
            [ONLINE]
          </span>
          <Clock />
        </div>
      </div>
    </div>
  )
}
