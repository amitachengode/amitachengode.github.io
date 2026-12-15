import { EXPERIENCE } from '../data/experience'
import { StreamText } from './StreamText'

const STATUS_COLOR: Record<string, string> = {
  ACTIVE: 'text-emerald-400',
  WIP: 'text-amber-400',
  COMPLETED: 'text-white/40',
}

export function Experience() {
  return (
    <section
      id="experience"
      className="flex min-h-screen flex-col justify-start bg-primary px-6 pb-16 pt-28 md:px-12 lg:px-20"
    >
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          <StreamText text="Experience" speed={8} tickMs={20} as="span" />
        </h2>
        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {EXPERIENCE.map((e, i) => (
            <div
              key={i}
              className="grid gap-2 py-6 md:grid-cols-[10rem_1fr_1fr_2fr_auto] md:items-baseline md:gap-6"
            >
              <p className="font-mono text-sm text-white/40">
                <StreamText
                  text={e.period}
                  speed={10}
                  tickMs={10}
                  startDelay={i * 300}
                  as="span"
                />
              </p>
              <p className="font-display text-xl font-semibold">
                <StreamText
                  text={e.role}
                  speed={6}
                  tickMs={14}
                  startDelay={i * 300 + 100}
                  as="span"
                />
              </p>
              <p className="text-white/60">
                <StreamText
                  text={e.org}
                  speed={6}
                  tickMs={14}
                  startDelay={i * 300 + 200}
                  as="span"
                />
              </p>
              <p className="text-sm leading-relaxed text-white/50">
                <StreamText
                  text={e.summary}
                  speed={3}
                  tickMs={18}
                  startDelay={i * 300 + 300}
                />
              </p>
              {e.status && (
                <span
                  className={`font-mono text-xs uppercase tracking-wider ${STATUS_COLOR[e.status] ?? 'text-white/40'}`}
                >
                  <StreamText
                    text={e.status}
                    speed={12}
                    tickMs={8}
                    startDelay={i * 300 + 400}
                    as="span"
                  />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
