import { ACADEMIC, EXPERIENCE, type ExperienceEntry } from '../data/experience'
import { Text } from './Text'
import { BriefcaseIcon, GradCapIcon } from './icons'

const STATUS_COLOR: Record<string, string> = {
  ACTIVE: 'text-emerald-400',
  WIP: 'text-amber-400',
  COMPLETED: 'text-white/40',
}

function Row({ e }: { e: ExperienceEntry }) {
  return (
    <div className="grid gap-2 py-6 md:grid-cols-[10rem_1.2fr_1fr_2.5fr_auto] md:items-baseline md:gap-6">
      <p className="min-w-0 font-mono text-sm text-white/40">
        <Text text={e.period} as="span" />
      </p>
      <p className="min-w-0 font-display text-xl font-semibold">
        <Text text={e.role} as="span" />
      </p>
      <p className="min-w-0 text-white/60">
        <Text text={e.org} as="span" />
      </p>
      <p className="min-w-0 text-sm leading-relaxed text-white/50">
        <Text text={e.summary} />
      </p>
      {e.status && (
        <span
          className={`font-mono text-xs uppercase tracking-wider ${STATUS_COLOR[e.status] ?? 'text-white/40'}`}
        >
          <Text text={e.status} as="span" />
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
          <Text text="Experience" as="span" />
        </h2>

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {EXPERIENCE.map((e, i) => (
            <Row key={i} e={e} />
          ))}
        </div>

        <h3 className="mt-14 flex items-center gap-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          <GradCapIcon size={34} className="shrink-0" />
          <Text text="Academic" as="span" />
        </h3>
        <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
          {ACADEMIC.map((e, i) => (
            <Row key={i} e={e} />
          ))}
        </div>
      </div>
    </section>
  )
}
