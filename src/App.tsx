const WIDTH = 2880
const STEP = 180

/** Smooth repeating sine-like path across the full width */
function wavePath(y: number, amp: number) {
  let d = `M0 ${y} Q ${STEP / 2} ${y - amp} ${STEP} ${y}`
  for (let x = STEP * 2; x <= WIDTH; x += STEP) {
    d += ` T ${x} ${y}`
  }
  return d
}

// y position, amplitude, drift speed class
const LINES = [
  { y: 90, amp: 36, speed: 'wave-slow' },
  { y: 170, amp: 48, speed: 'wave-mid' },
  { y: 260, amp: 30, speed: 'wave-fast' },
  { y: 350, amp: 55, speed: 'wave-slow' },
  { y: 440, amp: 40, speed: 'wave-mid' },
  { y: 530, amp: 60, speed: 'wave-fast' },
  { y: 620, amp: 34, speed: 'wave-slow' },
  { y: 700, amp: 50, speed: 'wave-mid' },
]

function WaveBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg
        className="absolute left-0 top-0 h-full w-[200%]"
        viewBox={`0 0 ${WIDTH} 800`}
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="line-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        {LINES.map(({ y, amp, speed }) => (
          <g key={y} className={`wave ${speed}`}>
            <path
              d={wavePath(y, amp)}
              stroke="url(#line-grad)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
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
