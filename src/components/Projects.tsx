import { PROJECTS } from '../data/projects'
import { StreamText } from './StreamText'
import { ArrowUpRightIcon, CodeIcon } from './icons'

export function Projects() {
  return (
    <section
      id="projects"
      className="flex min-h-screen flex-col justify-start bg-secondary px-6 pb-16 pt-28 md:px-12 lg:px-20"
    >
      <div className="w-full max-w-6xl">
        <h2 className="flex items-center gap-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          <CodeIcon size={34} className="shrink-0" />
          <StreamText text="Projects" speed={8} tickMs={20} as="span" />
        </h2>
        <p className="mt-3 max-w-xl text-white/60">
          <StreamText
            text="Things I've explored and built."
            speed={4}
            tickMs={20}
            startDelay={400}
          />
        </p>
      </div>

      {PROJECTS.length === 0 ? (
        <div className="mt-12 border border-dashed border-white/20 px-6 py-10 text-center font-mono text-sm text-white/40">
          <StreamText
            text="// project details coming soon"
            speed={6}
            tickMs={16}
            startDelay={800}
            as="span"
          />
        </div>
      ) : (
        <div className="no-scrollbar -mx-6 mt-8 grid min-h-0 flex-1 auto-cols-[20rem] grid-flow-col grid-rows-2 gap-0 overflow-x-auto overflow-y-hidden px-6 sm:auto-cols-[24rem] md:-mx-12 md:px-12 lg:-mx-20 lg:px-20">
            {PROJECTS.map((p, i) => (
              <article
                key={p.id}
                className="flex flex-col border border-white/10 bg-primary p-6"
              >
                <p className="font-mono text-xs text-white/40">
                  <StreamText
                    text={String(i + 1).padStart(2, '0')}
                    speed={10}
                    tickMs={10}
                    startDelay={i * 200}
                    as="span"
                  />
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold">
                  <StreamText
                    text={p.name}
                    speed={6}
                    tickMs={14}
                    startDelay={i * 200 + 100}
                    as="span"
                  />
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  <StreamText
                    text={p.description}
                    speed={3}
                    tickMs={18}
                    startDelay={i * 200 + 200}
                  />
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.techStack.map((t, j) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-xs text-white/60"
                    >
                      <StreamText
                        text={t}
                        speed={12}
                        tickMs={8}
                        startDelay={i * 200 + 300 + j * 80}
                        as="span"
                      />
                    </span>
                  ))}
                </div>
                {(p.repoUrl || p.liveUrl) && (
                  <div className="mt-auto flex gap-4 pt-5 font-mono text-sm">
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-white/70 underline-offset-4 hover:text-white hover:underline"
                      >
                        source <ArrowUpRightIcon size={12} />
                      </a>
                    )}
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-white/70 underline-offset-4 hover:text-white hover:underline"
                      >
                        live <ArrowUpRightIcon size={12} />
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
        </div>
      )}
    </section>
  )
}
