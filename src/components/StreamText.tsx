import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ElementType,
} from 'react'
import clsx from 'clsx'

const PUNCTUATION = new Set(['.', ',', '?', '!', ':', ';', '—', '–'])

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

interface StreamTextProps {
  text: string
  /** Base chunk size in characters per tick */
  speed?: number
  /** Milliseconds between ticks */
  tickMs?: number
  startDelay?: number
  onDone?: () => void
  as?: ElementType
  className?: string
  startWhenVisible?: boolean
  /** Bypass animation and render instantly */
  instant?: boolean
  /** Bump this value to replay the stream */
  replayKey?: number
  /** Cursor glyph shown while streaming */
  cursor?: string
}

/**
 * Streams text in token-like chunks with jitter and punctuation pauses.
 * Reserves final layout height, exposes full text to screen readers,
 * replays on replayKey change, and completes early if scrolled past fast.
 */
export function StreamText({
  text,
  speed = 2,
  tickMs = 20,
  startDelay = 0,
  onDone,
  as: Tag = 'p',
  className,
  startWhenVisible = true,
  instant = false,
  replayKey = 0,
  cursor = '█',
}: StreamTextProps) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const [done, setDone] = useState(false)
  const wrapRef = useRef<HTMLElement>(null)
  const timers = useRef<number[]>([])
  const startedRef = useRef(false)
  const doneRef = useRef(false)
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t))
    timers.current = []
  }, [])

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    setCount(text.length)
    setDone(true)
    onDoneRef.current?.()
  }, [text.length])

  const reset = useCallback(() => {
    clearTimers()
    startedRef.current = false
    doneRef.current = false
    setCount(0)
    setStarted(false)
    setDone(false)
  }, [clearTimers])

  const begin = useCallback(() => {
    if (startedRef.current) return
    startedRef.current = true
    if (instant || prefersReducedMotion()) {
      finish()
      return
    }
    setStarted(true)

    let i = 0
    const tick = () => {
      if (i >= text.length) {
        finish()
        return
      }
      const chunk = 1 + Math.floor(Math.random() * Math.min(4, speed + 2))
      i = Math.min(text.length, i + chunk)
      setCount(i)
      const last = text[i - 1]
      const pause = PUNCTUATION.has(last)
        ? tickMs * (4 + Math.random() * 4)
        : tickMs * (0.7 + Math.random() * 0.6)
      timers.current.push(window.setTimeout(tick, pause))
    }
    timers.current.push(window.setTimeout(tick, startDelay))
  }, [finish, instant, speed, startDelay, text, tickMs])

  // Replay on demand
  useEffect(() => {
    reset()
  }, [replayKey, reset])

  // Viewport trigger
  useEffect(() => {
    if (!startWhenVisible || startedRef.current || doneRef.current) return
    const el = wrapRef.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      begin()
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect()
          begin()
        }
      },
      { threshold: 0.2 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [startWhenVisible, begin, replayKey])

  // Immediate mode
  useEffect(() => {
    if ((!startWhenVisible || instant) && !doneRef.current) begin()
  }, [startWhenVisible, instant, begin, replayKey])

  // Fast-scroll reveal: finish early if the block leaves the viewport upward
  useEffect(() => {
    if (!started || done) return
    const el = wrapRef.current
    if (!el) return
    const onScroll = () => {
      if (el.getBoundingClientRect().top < -window.innerHeight * 0.6) finish()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [started, done, finish])

  // Timer cleanup on unmount
  useEffect(() => clearTimers, [clearTimers])

  const shown = text.slice(0, count)

  return (
    <Tag ref={wrapRef} className={clsx('relative', className)}>
      <noscript>
        <span>{text}</span>
      </noscript>
      {/* Invisible full text reserves final layout height */}
      <span className="invisible" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0">
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {shown}
          {started && !done && <span className="tui-blink text-ok">{cursor}</span>}
        </span>
      </span>
    </Tag>
  )
}
