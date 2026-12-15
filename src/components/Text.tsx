import type { ElementType } from 'react'
import clsx from 'clsx'

interface TextProps {
  text: string
  as?: ElementType
  className?: string
}

/** Renders text inside a semantic element — kept as a component so call sites stay uniform. */
export function Text({ text, as: Tag = 'p', className }: TextProps) {
  return <Tag className={clsx(className)}>{text}</Tag>
}
