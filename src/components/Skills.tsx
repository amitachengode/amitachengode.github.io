import { SKILL_GROUPS } from '../data/skills'
import { StreamText } from './StreamText'
import { WrenchIcon } from './icons'

export function Skills() {
  return (
    <section
      id="skills"
      className="flex min-h-screen flex-col justify-start bg-secondary px-6 pb-16 pt-28 md:px-12 lg:px-20"
    >
      <div className="w-full max-w-6xl">
        <h2 className="flex items-center gap-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          <WrenchIcon size={34} className="shrink-0" />
          <StreamText text="Languages" speed={8} tickMs={20} as="span" />
        </h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
          {SKILL_GROUPS.map((group, gi) => (
            <div
              key={group.title}
              className={`bg-secondary p-6 ${SKILL_GROUPS.length === 1 ? 'sm:col-span-2' : ''}`}
            >
              <h3 className="font-mono text-xs uppercase tracking-widest text-white/40">
                <StreamText
                  text={group.title}
                  speed={12}
                  tickMs={8}
                  startDelay={gi * 200}
                  as="span"
                />
              </h3>
              <ul className="mt-4 space-y-2">
                {group.primary.map((t, i) => (
                  <li key={t} className="text-base font-medium text-white">
                    <StreamText
                      text={t}
                      speed={8}
                      tickMs={12}
                      startDelay={gi * 200 + 100 + i * 60}
                      as="span"
                    />
                  </li>
                ))}
              </ul>
              {group.secondary.length > 0 && (
                <p className="mt-4 text-sm leading-relaxed text-white/40">
                  <StreamText
                    text={group.secondary.join(' · ')}
                    speed={5}
                    tickMs={14}
                    startDelay={gi * 200 + 300}
                  />
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
