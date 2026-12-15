/**
 * Global FIFO queue for streaming blocks.
 * Each enqueued task runs only after the previous one settles,
 * so text blocks play strictly one after another.
 */
let tail: Promise<void> = Promise.resolve()

export function enqueueStream(fn: () => Promise<void>): Promise<void> {
  const run = tail.then(fn)
  tail = run.catch(() => {})
  return run
}
