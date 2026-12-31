import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'
import type { ExperienceItem } from '../data/portfolio'
import { TopLeftNotch, TopRightNotch } from './SculptedNotch'

interface ExperienceSectionProps {
  items: ExperienceItem[]
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [allExpanded, setAllExpanded] = useState(false)

  const syncExpandedState = () => {
    const el = containerRef.current
    if (!el) return
    const list = Array.from(el.querySelectorAll<HTMLDetailsElement>('details.exp-item'))
    setAllExpanded(list.length > 0 && list.every((item) => item.open))
  }

  const handleToggleAll = () => {
    const el = containerRef.current
    if (!el) return
    const nextOpen = !allExpanded
    el.querySelectorAll<HTMLDetailsElement>('details.exp-item').forEach((item) => {
      item.open = nextOpen
    })
    setAllExpanded(nextOpen)
  }

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-6 rounded-[30px] bg-[var(--surface)]"
    >
      <div className="flex items-start justify-between gap-2">
        <TopLeftNotch>
          <span className="font-mono-meta text-xs font-medium text-[var(--fg-secondary)]">
            02 — Pengalaman Magang
          </span>
        </TopLeftNotch>

        <TopRightNotch>
          <button
            type="button"
            onClick={handleToggleAll}
            aria-expanded={allExpanded}
            className="cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 font-mono-meta text-[11px] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {allExpanded ? 'tutup semua' : 'buka semua'}
          </button>
        </TopRightNotch>
      </div>

      <div className="px-5 pb-7 pt-4 sm:px-8 sm:pb-8 lg:px-10">
        <h2 id="experience-heading" className="sr-only">
          Pengalaman Magang
        </h2>

        <div
          ref={containerRef}
          className="divide-y divide-[var(--border)] rounded-[22px] border border-[var(--border)] bg-[var(--bg-elevated)] px-5 sm:px-7"
        >
          {items.map((exp) => (
            <details
              key={exp.id}
              onToggle={syncExpandedState}
              className="exp-item group py-4 sm:py-5"
            >
              <summary className="grid grid-cols-1 items-start gap-2 rounded-lg py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:grid-cols-[1fr_auto] md:items-center md:gap-6">
                <div className="flex items-center gap-3.5">
                  <ChevronRight
                    className="exp-chevron h-4 w-4 shrink-0 text-[var(--fg-muted)] group-hover:text-[var(--fg)]"
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] font-mono-meta text-xs font-medium text-[var(--fg-secondary)] sm:inline-flex"
                  >
                    {exp.companyMark}
                  </span>
                  <div>
                    <span className="block text-[15px] font-semibold tracking-[-0.015em] text-[var(--fg)] sm:text-base">
                      {exp.role}
                    </span>
                    <span className="block text-sm text-[var(--fg-secondary)]">
                      {exp.company} · <span className="text-[var(--fg-muted)]">{exp.location}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pl-7 md:flex-col md:items-end md:gap-0.5 md:pl-0">
                  <span className="font-mono-meta text-xs tabular-nums text-[var(--fg-secondary)]">
                    {exp.period}
                  </span>
                  <span className="font-mono-meta text-[11px] text-[var(--fg-muted)]">
                    {exp.type}
                  </span>
                </div>
              </summary>

              <div className="pl-7 pt-3.5 sm:pl-[68px]">
                <ul className="max-w-3xl space-y-1.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {exp.links && exp.links.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {exp.links.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
