const WAVES = [
  { className: 'wave-slow', opacity: 0.05, y: 120 },
  { className: 'wave-mid', opacity: 0.08, y: 200 },
  { className: 'wave-fast', opacity: 0.12, y: 300 },
]

function WaveBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg
        className="absolute bottom-0 left-0 h-[45vh] w-[200%]"
        viewBox="0 0 2880 400"
        preserveAspectRatio="none"
        fill="none"
      >
        {WAVES.map(({ className, opacity, y }) => (
          <g key={className} className={`wave ${className}`} opacity={opacity}>
            <path
              d="M0 200 Q 180 120 360 200 T 720 200 T 1080 200 T 1440 200 T 1800 200 T 2160 200 T 2520 200 T 2880 200 V400 H0 Z"
              transform={`translate(0 ${y - 200})`}
              fill="white"
            />
          </g>
        ))}
      </svg>
    </div>
  )
}

export default function App() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-primary font-mono text-fg">
      <WaveBackground />
      <div className="relative px-6 text-center">
        <p className="mb-4 text-sm tracking-widest text-white/50">~/portfolio</p>
        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl md:text-8xl">
          Amit A Chengode
        </h1>
        <p className="mt-6 text-base text-white/70 sm:text-lg">
          CSE student — exploring and building
        </p>
      </div>
    </main>
  )
}
