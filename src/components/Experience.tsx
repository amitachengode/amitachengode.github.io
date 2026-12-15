import { ACADEMIC, EXPERIENCE, type ExperienceEntry } from '../data/experience'
import { StreamText } from './StreamText'
import { BriefcaseIcon, GradCapIcon } from './icons'

const STATUS_COLOR: Record<string, string> = {
  ACTIVE: 'text-emerald-400',
  WIP: 'text-amber-400',
  COMPLETED: 'text-white/40',
}

function Row({ e, delay }: { e: ExperienceEntry; delay: number }) {
  return (
    <div className="grid gap-2 py-6 md:grid-cols-[10rem_1.2fr_1fr_2.5fr_auto] md:items-baseline md:gap-6">
      <p className="min-w-0 font-mono text-sm text-white/40">
        <StreamText text={e.period} speed={10} tickMs={10} startDelay={delay} as="span" />
      </p>
      <p className="min-w-0 font-display text-xl font-semibold">
        <StreamText text={e.role} speed={6} tickMs={14} startDelay={delay + 100} as="span" />
      </p>
      <p className="min-w-0 text-white/60">
        <StreamText text={e.org} speed={6} tickMs={14} startDelay={delay + 200} as="span" />
      </p>
      <p className="min-w-0 text-sm leading-relaxed text-white/50">
        <StreamText text={e.summary} speed={3} tickMs={18} startDelay={delay + 300} />
      </p>
      {e.status && (
        <span
          className={`font-mono text-xs uppercase tracking-wider ${STATUS_COLOR[e.status] ?? 'text-white/40'}`}
        >
          <StreamText text={e.status} speed={12} tickMs={8} startDelay={delay + 400} as="span" />
        </span>
      )}
    </div>
  )
}

export function Experience() {
  return (
    <section
      id="experience"
      className="flex min-h-screen flex-col justify-start bg-primary px-6 pb-16 pt-28 md:px-12 lg:px-20"
    >
      <div className="w-full">
        <h2 className="flex items-center gap-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          <BriefcaseIcon size={34} className="shrink-0" />
          <StreamText text="Experience" speed={8} tickMs={20} as="span" />
        </h2>

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {EXPERIENCE.map((e, i) => (
            <Row key={i} e={e} delay={400 + i * 300} />
          ))}
        </div>

        <h3 className="mt-14 flex items-center gap-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          <GradCapIcon size={34} className="shrink-0" />
          <StreamText text="Academic" speed={8} tickMs={20} startDelay={900} as="span" />
        </h3>
        <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
          {ACADEMIC.map((e, i) => (
            <Row key={i} e={e} delay={1100 + i * 300} />
          ))}
        </div>
      </div>
    </section>
  )
}
