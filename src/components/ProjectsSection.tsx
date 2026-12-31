import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { ProjectCategory, ProjectItem } from '../data/portfolio'
import { ProjectArtwork } from './ProjectArtwork'

interface ProjectsSectionProps {
  projects: ProjectItem[]
}

type FilterKey = 'all' | ProjectCategory

const INITIAL_VISIBLE = 4

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')
  const [expanded, setExpanded] = useState(false)

  const counts: Record<FilterKey, number> = {
    all: projects.length,
    'ui-ux': projects.filter((p) => p.category === 'ui-ux').length,
    'full-stack': projects.filter((p) => p.category === 'full-stack').length,
    'front-end': projects.filter((p) => p.category === 'front-end').length,
    visual: projects.filter((p) => p.category === 'visual').length,
  }

  const filtered =
    activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter)

  const visibleProjects = expanded ? filtered : filtered.slice(0, INITIAL_VISIBLE)
  const remaining = filtered.length - visibleProjects.length

  const allFilters: Array<{ key: FilterKey; label: string }> = [
    { key: 'all', label: 'all' },
    { key: 'ui-ux', label: 'ui/ux' },
    { key: 'full-stack', label: 'full-stack' },
    { key: 'front-end', label: 'front-end' },
    { key: 'visual', label: 'visual' },
  ]
  const filters = allFilters.filter((f) => f.key === 'all' || counts[f.key] > 0)

  const handleFilterChange = (next: FilterKey) => {
    setActiveFilter(next)
    setExpanded(false)
  }

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-6 rounded-[30px] bg-[var(--surface)] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <h2
          id="work-heading"
          className="text-3xl font-semibold tracking-[-0.03em] text-[var(--fg)] sm:text-[36px]"
        >
          Karya
        </h2>

        <div
          role="group"
          aria-label="Filter proyek berdasarkan kategori"
          className="inline-flex w-fit items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-1"
        >
          {filters.map((filter, idx) => {
            const isActive = activeFilter === filter.key
            return (
              <div key={filter.key} className="flex items-center">
                {idx === 1 && (
                  <span aria-hidden="true" className="mx-1 h-3.5 w-px bg-[var(--border)]" />
                )}
                <button
                  type="button"
                  onClick={() => handleFilterChange(filter.key)}
                  aria-pressed={isActive}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    isActive
                      ? 'bg-[var(--badge-bg)] text-[var(--badge-fg)]'
                      : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  <span>{filter.label}</span>
                  <span
                    className={`font-mono-meta text-[10px] tabular-nums ${
                      isActive ? 'opacity-75' : 'opacity-65'
                    }`}
                  >
                    {counts[filter.key]}
                  </span>
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Clean 2-column cards: Cover/Artwork + Title/Year + Summary only */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col rounded-[24px] border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 transition-colors duration-300 hover:border-[var(--border-strong)] sm:p-4"
          >
            <Link
              to={`/work/${project.slug}`}
              className="flex flex-1 flex-col rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <div className="overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--bg)]">
                <div className="transition-transform duration-500 ease-out group-hover:scale-[1.018]">
                  {project.coverImage ? (
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      loading="lazy"
                      className="aspect-16/9 w-full object-cover"
                    />
                  ) : (
                    project.artworkId && <ProjectArtwork artworkId={project.artworkId} />
                  )}
                </div>
              </div>

              <div className="px-1.5 pb-1.5 pt-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] sm:text-xl">
                    {project.title}
                  </h3>

                  <span className="font-mono-meta shrink-0 text-xs tabular-nums text-[var(--fg-muted)]">
                    {project.year}
                  </span>
                </div>

                <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--fg-secondary)]">
                  {project.summary}
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>

      {filtered.length > INITIAL_VISIBLE && (
        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="cursor-pointer rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 font-mono-meta text-xs text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {expanded ? 'tampilkan lebih sedikit' : `tampilkan ${remaining} karya lainnya`}
          </button>
        </div>
      )}
    </section>
  )
}
