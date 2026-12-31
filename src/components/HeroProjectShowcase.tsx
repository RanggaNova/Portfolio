import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { ProjectItem } from '../data/portfolio'
import { ProjectArtwork } from './ProjectArtwork'

interface HeroProjectShowcaseProps {
  projects: ProjectItem[]
}

const CYCLE_MS = 1600

export function HeroProjectShowcase({ projects }: HeroProjectShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (projects.length <= 1 || paused) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length)
    }, CYCLE_MS)

    return () => window.clearInterval(timer)
  }, [projects.length, paused])

  if (projects.length === 0) return null

  const active = projects[activeIndex]

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="rounded-[24px] border border-[var(--border)] bg-[var(--bg-elevated)] p-3 shadow-xs transition-colors hover:border-[var(--border-strong)] sm:p-3.5"
    >
      <Link
        to={`/work/${active.slug}`}
        className="group block rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
      >
        <div className="overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--bg)]">
          <div key={active.slug} className="showcase-swap">
            {active.coverImage ? (
              <img
                src={active.coverImage}
                alt={active.title}
                className="aspect-16/9 w-full object-cover"
              />
            ) : (
              active.artworkId && <ProjectArtwork artworkId={active.artworkId} />
            )}
          </div>
        </div>

        <div className="px-1.5 pb-1 pt-3.5">
          <div className="truncate text-sm font-semibold tracking-tight text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] sm:text-[15px]">
            {active.title}
          </div>
          <p className="mt-0.5 truncate text-xs text-[var(--fg-muted)]">{active.tagline}</p>
        </div>
      </Link>
    </div>
  )
}
