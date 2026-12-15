import { StreamText } from './components/StreamText'

const NAME = 'Amit A Chengode'
const LINE_1 =
  "I'm a Computer Science student who spends most of my time exploring and building."
const LINE_2 =
  'Lately that means applied AI — RAG pipelines, agentic workflows, and desktop tools that solve real problems.'

export default function App() {
  return (
    <main className="flex min-h-screen items-center bg-primary text-fg">
      <div className="mx-auto w-full max-w-3xl px-6 py-24">
        <h1 className="font-display text-5xl font-bold tracking-tight sm:text-7xl md:text-8xl">
          <StreamText
            text={NAME}
            speed={10}
            tickMs={20}
            startDelay={200}
            as="span"
          />
        </h1>
        <div className="mt-8 max-w-xl space-y-4 text-lg leading-relaxed text-white/70">
          <StreamText text={LINE_1} speed={3} tickMs={22} startDelay={900} />
          <StreamText text={LINE_2} speed={3} tickMs={22} startDelay={1600} />
        </div>
      </div>
    </main>
  )
}
