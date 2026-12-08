import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  index: string
  kicker: string
  title: string
  description?: string
  aside?: ReactNode
}

export function SectionHeading({ index, kicker, title, description, aside }: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="mb-12 flex flex-col gap-8 md:mb-16 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <div className="mb-5 flex items-center gap-4">
            <span className="eyebrow accent">{index}</span>
            <span className="h-px w-14 bg-accent/50" />
            <span className="eyebrow">{kicker}</span>
          </div>
          <h2 className="display text-[clamp(2.4rem,6vw,5rem)] font-bold text-white">{title}</h2>
          {description && (
            <p className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-muted md:text-base">
              {description}
            </p>
          )}
        </div>
        {aside && <div className="shrink-0">{aside}</div>}
      </div>
    </Reveal>
  )
}
