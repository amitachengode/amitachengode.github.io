import { useState } from 'react'
import { StreamText } from './components/StreamText'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'

const NAME = 'Amit A Chengode'
const EMAIL = 'amitachengode@gmail.com'
const LINE_1 =
  "I'm a Computer Science student who spends most of my time exploring and building."
const LINE_2 =
  'Lately that means applied AI — RAG pipelines, agentic workflows, and desktop tools that solve real problems.'

const LINKS = [
  { label: 'GitHub', href: 'https://github.com/amitachengode/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/amit-a-chengode/' },
]

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(EMAIL)
          setCopied(true)
          setTimeout(() => setCopied(false), 1600)
        } catch {
          window.location.href = `mailto:${EMAIL}`
        }
      }}
      className="border border-white/20 px-4 py-2 font-mono text-sm text-white/80 transition-colors hover:border-white hover:bg-secondary hover:text-white"
    >
      {copied ? 'Copied ✓' : 'Email'}
    </button>
  )
}

export default function App() {
  return (
    <div className="bg-primary text-fg">
      <section className="flex min-h-screen flex-col justify-center px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto w-full max-w-6xl">
        <h1 className="font-display text-[clamp(3rem,10vw,9rem)] font-bold leading-[0.95] tracking-tight">
          <StreamText
            text={NAME}
            speed={10}
            tickMs={20}
            startDelay={200}
            as="span"
          />
        </h1>
        <div className="mt-10 max-w-2xl space-y-4 text-lg leading-relaxed text-white/70">
          <StreamText text={LINE_1} speed={3} tickMs={22} startDelay={900} />
          <StreamText text={LINE_2} speed={3} tickMs={22} startDelay={1600} />
        </div>
        <nav aria-label="Social links" className="mt-10 flex flex-wrap gap-3">
          {LINKS.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 px-4 py-2 font-mono text-sm text-white/80 transition-colors hover:border-white hover:bg-secondary hover:text-white"
            >
              <StreamText
                text={`${l.label} ↗`}
                speed={6}
                tickMs={18}
                startDelay={2400 + i * 250}
                as="span"
              />
            </a>
          ))}
          <CopyEmail />
        </nav>
        </div>
      </section>
      <Projects />
      <Experience />
      <Skills />
    </div>
  )
}

