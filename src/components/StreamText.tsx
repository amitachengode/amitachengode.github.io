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
  /** Higher = faster pacing */
  speed?: number
  /** Base milliseconds between characters */
  tickMs?: number
  startDelay?: number
  as?: ElementType
  className?: string
  startWhenVisible?: boolean
  instant?: boolean
  replayKey?: number
  cursor?: string
}

/**
 * Streams text one character at a time with a block cursor.
 * Reserves layout height, exposes full text to screen readers,
 * and renders instantly under prefers-reduced-motion.
 */
export function StreamText({
  text,
  speed = 4,
  tickMs = 24,
  startDelay = 0,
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

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t))
    timers.current = []
  }, [])

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    setCount(text.length)
    setDone(true)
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
    const rate = tickMs * Math.min(2, Math.max(0.35, 8 / speed))
    const tick = () => {
      if (i >= text.length) {
        finish()
        return
      }
      i += 1
      setCount(i)
      const pause = PUNCTUATION.has(text[i - 1])
        ? rate * (4 + Math.random() * 4)
        : rate * (0.7 + Math.random() * 0.6)
      timers.current.push(window.setTimeout(tick, pause))
    }
    timers.current.push(window.setTimeout(tick, startDelay))
  }, [finish, instant, speed, startDelay, text, tickMs])

  useEffect(() => {
    reset()
  }, [replayKey, reset])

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

  useEffect(() => {
    if ((!startWhenVisible || instant) && !doneRef.current) begin()
  }, [startWhenVisible, instant, begin, replayKey])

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

  useEffect(() => clearTimers, [clearTimers])

  const shown = text.slice(0, count)

  return (
    <Tag ref={wrapRef} className={clsx('relative', className)}>
      <noscript>
        <span>{text}</span>
      </noscript>
      <span className="invisible" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0">
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {shown}
          {started && !done && <span className="animate-pulse text-white/60">{cursor}</span>}
        </span>
      </span>
    </Tag>
  )
}
