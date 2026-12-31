import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { DribbbleIcon } from '../components/BrandIcons'
import { ProjectArtwork } from '../components/ProjectArtwork'
import { TopLeftNotch, TopRightNotch } from '../components/SculptedNotch'
import { ThemeToggle } from '../components/ThemeToggle'
import { portfolioData } from '../data/portfolio'

interface LightboxEntry {
  groupTitle: string
  layout: 'mobile' | 'desktop'
  framed: boolean
  src: string
  title: string
}

const CURRENT_YEAR = new Date().getFullYear()

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const projectIndex = portfolioData.projects.findIndex((p) => p.slug === slug)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const lightboxTitleId = useId()
  const [selectedScreenIdx, setSelectedScreenIdx] = useState<number | null>(null)

  const project = projectIndex !== -1 ? portfolioData.projects[projectIndex] : null

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — ${portfolioData.profile.name}`
    }
  }, [project])

  const flatScreens = useMemo<LightboxEntry[]>(() => {
    if (!project?.screenGroups) return []
    return project.screenGroups.flatMap((group) =>
      group.screens.map((s) => ({
        groupTitle: group.groupTitle,
        layout: group.layout ?? 'mobile',
        framed: Boolean(group.framed),
        src: s.src,
        title: s.title,
      })),
    )
  }, [project])

  // Safari fallback for light-dismiss <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    let pressedOutside = false
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
    }

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e)
    }
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  // Keyboard left/right inside open screen lightbox
  useEffect(() => {
    if (selectedScreenIdx === null || flatScreens.length <= 1) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (!dialogRef.current?.open) return
      if (e.key === 'ArrowRight') {
        setSelectedScreenIdx((prev) =>
          prev === null ? 0 : (prev + 1) % flatScreens.length,
        )
      } else if (e.key === 'ArrowLeft') {
        setSelectedScreenIdx((prev) =>
          prev === null ? 0 : (prev - 1 + flatScreens.length) % flatScreens.length,
        )
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedScreenIdx, flatScreens.length])

  if (!project) {
    return <Navigate to="/" replace />
  }

  const nextProject =
    portfolioData.projects[(projectIndex + 1) % portfolioData.projects.length]

  const openScreenLightbox = (src: string) => {
    const idx = flatScreens.findIndex((s) => s.src === src)
    if (idx === -1) return
    setSelectedScreenIdx(idx)
    dialogRef.current?.showModal()
  }

  const activeScreen =
    selectedScreenIdx !== null ? flatScreens[selectedScreenIdx] ?? null : null

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col gap-4 px-3 py-3 sm:px-5 sm:py-5 lg:px-6 lg:py-6">
      {/* 1. Title & Cover Visual */}
      <article className="relative rounded-[30px] bg-[var(--surface)]">
        <header className="flex items-start justify-between gap-2">
          <TopLeftNotch>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>kembali</span>
            </Link>
          </TopLeftNotch>

          <TopRightNotch>
            <ThemeToggle />
          </TopRightNotch>
        </header>

        <div className="px-6 pb-10 pt-6 sm:px-10 sm:pb-12 lg:px-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-semibold tracking-[-0.035em] text-[var(--fg)] sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
                {project.tagline}
              </p>
            </div>

            {(project.links.live || project.links.dribbble) && (
              <div className="flex flex-wrap gap-2.5">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--badge-bg)] px-4 py-2.5 text-xs font-medium text-[var(--badge-fg)] transition-opacity hover:opacity-90"
                  >
                    <span>Lihat live</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {project.links.dribbble && (
                  <a
                    href={project.links.dribbble}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--badge-bg)] px-4 py-2.5 text-xs font-medium text-[var(--badge-fg)] transition-opacity hover:opacity-90"
                  >
                    <DribbbleIcon className="h-3.5 w-3.5" />
                    <span>Dribbble</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="mt-8 overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--bg-elevated)] shadow-xs">
            {project.coverImage ? (
              <img
                src={project.coverImage}
                alt={project.title}
                className="aspect-16/9 w-full object-cover"
              />
            ) : (
              project.artworkId && <ProjectArtwork artworkId={project.artworkId} large />
            )}
          </div>
        </div>
      </article>

      {/* 2. Modified Explanation Layout: Sticky Context Sidebar (4 col) + Clean Editorial Narrative (8 col), ZERO tags */}
      <section
        aria-label="Penjelasan proyek"
        className="rounded-[30px] bg-[var(--surface)] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left sticky plain key-value ledger (no pill tags) */}
          <aside className="lg:col-span-4">
            <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:sticky lg:top-8">
              <div className="py-4">
                <dt className="text-xs font-medium text-[var(--fg-muted)]">Peran</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--fg)]">{project.role}</dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium text-[var(--fg-muted)]">Tahun</dt>
                <dd className="mt-1 text-sm font-medium tabular-nums text-[var(--fg)]">
                  {project.timeline}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium text-[var(--fg-muted)]">Lingkup</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--fg)]">{project.scope}</dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium text-[var(--fg-muted)]">Alat</dt>
                <dd className="mt-1 text-sm leading-relaxed text-[var(--fg-secondary)]">
                  {project.toolsText}
                </dd>
              </div>
              {project.links.live && (
                <div className="py-4">
                  <dt className="text-xs font-medium text-[var(--fg-muted)]">Website</dt>
                  <dd className="mt-1 text-sm font-medium">
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--accent)] underline-offset-4 hover:underline"
                    >
                      <span>{project.links.live.replace(/^https?:\/\/|\/$/g, '')}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </aside>

          {/* Right narrative flow */}
          <div className="space-y-12 lg:col-span-8">
            <div>
              <h2 className="text-xs font-medium text-[var(--fg-muted)]">Latar Belakang</h2>
              <p className="mt-3 text-lg leading-relaxed text-[var(--fg)] sm:text-[21px] sm:leading-[1.55]">
                {project.background}
              </p>
            </div>

            <div>
              <h2 className="text-xs font-medium text-[var(--fg-muted)]">Pendekatan</h2>
              <p className="mt-3 text-base leading-[1.75] text-[var(--fg-secondary)] sm:text-[17px]">
                {project.approach}
              </p>
            </div>

            {project.flowSteps.length > 0 && (
              <div className="border-t border-[var(--border)] pt-10">
                <h2 className="text-xs font-medium text-[var(--fg-muted)]">Alur Utama</h2>
                <ol className="mt-6 space-y-6">
                  {project.flowSteps.map((step, idx) => (
                    <li key={step.title} className="grid grid-cols-[28px_1fr] gap-4">
                      <span className="font-mono-meta pt-0.5 text-xs tabular-nums text-[var(--fg-muted)]">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold tracking-tight text-[var(--fg)]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-[15px]">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {project.learnings.length > 0 && (
              <div className="border-t border-[var(--border)] pt-10">
                <h2 className="text-xs font-medium text-[var(--fg-muted)]">Catatan Desain</h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-[15px]">
                  {project.learnings.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Screens Gallery (Inspired by /lilo's grouped clean phone previews) */}
      {project.screenGroups && project.screenGroups.length > 0 && (
        <section
          aria-labelledby="screens-heading"
          className="rounded-[30px] bg-[var(--surface)] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2
              id="screens-heading"
              className="text-3xl font-semibold tracking-[-0.03em] text-[var(--fg)] sm:text-4xl"
            >
              Tampilan Layar
            </h2>
            <p className="text-xs text-[var(--fg-muted)]">
              Klik layar mana pun untuk memperbesar.
            </p>
          </div>

          <div className="mt-10 space-y-14">
            {project.screenGroups.map((group, gIdx) => {
              const isDesktop = group.layout === 'desktop'
              const isFramed = Boolean(group.framed)
              const mobileGridCols =
                group.screens.length === 5 || group.screens.length === 10
                  ? 'xl:grid-cols-5'
                  : group.screens.length === 6 || group.screens.length === 12
                    ? 'xl:grid-cols-6'
                    : group.screens.length === 8
                      ? 'xl:grid-cols-8'
                      : 'xl:grid-cols-7'
              return (
                <div key={group.groupTitle || `group-${gIdx}`}>
                  {group.groupTitle && (
                    <h3 className="mb-5 text-base font-semibold tracking-tight text-[var(--fg)] sm:text-lg">
                      {group.groupTitle}
                    </h3>
                  )}

                  <ul
                    className={
                      isDesktop
                        ? 'grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3'
                        : `grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 ${mobileGridCols}`
                    }
                  >
                    {group.screens.map((screen) => (
                      <li key={screen.src} className="group flex flex-col">
                        <button
                          type="button"
                          onClick={() => openScreenLightbox(screen.src)}
                          aria-label={`Perbesar layar ${screen.title}`}
                          className={`cursor-pointer transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                            isDesktop
                              ? 'overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[0_14px_32px_-18px_rgba(0,0,0,0.22)]'
                              : isFramed
                                ? 'bg-transparent'
                                : 'overflow-hidden rounded-[13%/6%] border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[0_14px_32px_-18px_rgba(0,0,0,0.22)]'
                          }`}
                        >
                          <img
                            src={screen.src}
                            alt={screen.title}
                            loading="lazy"
                            className={
                              isDesktop
                                ? 'aspect-16/9 w-full object-cover'
                                : isFramed
                                  ? 'h-auto w-full object-contain drop-shadow-[0_16px_26px_rgba(0,0,0,0.16)]'
                                  : 'aspect-[393/852] w-full object-cover'
                            }
                          />
                        </button>
                        <p
                          className={`mt-3 text-[13px] leading-snug text-[var(--fg-muted)] ${
                            isFramed ? 'text-center' : ''
                          }`}
                        >
                          {screen.title}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* Next project */}
      <nav aria-label="Proyek berikutnya">
        <Link
          to={`/work/${nextProject.slug}`}
          className="group flex items-center justify-between gap-4 rounded-[26px] bg-[var(--surface)] px-6 py-6 transition-colors hover:bg-[var(--surface-hover)] sm:px-10"
        >
          <div>
            <span className="text-xs text-[var(--fg-muted)]">proyek berikutnya</span>
            <div className="mt-1 text-lg font-semibold tracking-tight text-[var(--fg)] group-hover:text-[var(--accent)]">
              {nextProject.title}
            </div>
            <p className="mt-0.5 text-sm text-[var(--fg-secondary)]">{nextProject.tagline}</p>
          </div>
          <ArrowRight
            className="h-5 w-5 shrink-0 text-[var(--fg-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--fg)]"
            aria-hidden="true"
          />
        </Link>
      </nav>

      <footer className="flex items-center justify-between rounded-[22px] bg-[var(--surface)] px-6 py-3.5 font-mono-meta text-xs text-[var(--fg-muted)] sm:px-8">
        <span>© {CURRENT_YEAR} {portfolioData.profile.name.toLowerCase()}</span>
        <Link to="/" className="text-[var(--fg-secondary)] hover:text-[var(--fg)]">
          semua karya
        </Link>
      </footer>

      {/* Native <dialog> Screen Lightbox */}
      <dialog
        ref={dialogRef}
        aria-labelledby={lightboxTitleId}
        {...({ closedby: 'any' } as Record<string, string>)}
        onClose={() => setSelectedScreenIdx(null)}
        className={`screen-lightbox w-full ${
          activeScreen?.layout === 'desktop' ? 'screen-lightbox--desktop' : ''
        }`}
      >
        {activeScreen && (
          <div className="flex flex-col items-center">
            <div className="mb-4 flex w-full items-center justify-between gap-4 px-1 text-white">
              <div>
                {activeScreen.groupTitle && (
                  <div className="text-xs text-white/60">{activeScreen.groupTitle}</div>
                )}
                <h1 id={lightboxTitleId} className="text-sm font-semibold">
                  {activeScreen.title}
                </h1>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  autoFocus
                  aria-label="Tutup tampilan layar"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
              {flatScreens.length > 1 && (
                <button
                  type="button"
                  aria-label="Layar sebelumnya"
                  onClick={() =>
                    setSelectedScreenIdx((prev) =>
                      prev === null ? 0 : (prev - 1 + flatScreens.length) % flatScreens.length,
                    )
                  }
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/25"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              )}

              <div
                className={
                  activeScreen.layout === 'desktop'
                    ? 'w-[min(86vw,1060px)] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15'
                    : activeScreen.framed
                      ? 'flex items-center justify-center'
                      : 'w-[min(74vw,calc((100svh-10rem)*393/852))] overflow-hidden rounded-[13%/6%] shadow-2xl ring-1 ring-white/15'
                }
              >
                <img
                  src={activeScreen.src}
                  alt={activeScreen.title}
                  className={
                    activeScreen.layout === 'desktop'
                      ? 'aspect-16/9 w-full object-cover'
                      : activeScreen.framed
                        ? 'max-h-[calc(100svh-10rem)] w-auto max-w-[78vw] object-contain drop-shadow-2xl'
                        : 'aspect-[393/852] w-full object-cover'
                  }
                />
              </div>

              {flatScreens.length > 1 && (
                <button
                  type="button"
                  aria-label="Layar berikutnya"
                  onClick={() =>
                    setSelectedScreenIdx((prev) =>
                      prev === null ? 0 : (prev + 1) % flatScreens.length,
                    )
                  }
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/25"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}
