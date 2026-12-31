import { ArrowUp, Mail, Phone } from 'lucide-react'
import { useEffect } from 'react'
import { AvatarPortrait } from '../components/AvatarPortrait'
import { DribbbleIcon } from '../components/BrandIcons'
import { ExperienceSection } from '../components/ExperienceSection'
import { HeroProjectShowcase } from '../components/HeroProjectShowcase'
import { ProjectsSection } from '../components/ProjectsSection'
import { TopLeftNotch, TopRightNotch } from '../components/SculptedNotch'
import { ThemeToggle } from '../components/ThemeToggle'
import { portfolioData } from '../data/portfolio'
import { scrollToTarget } from '../hooks/useSmoothScroll'

const CURRENT_YEAR = new Date().getFullYear()

export function HomePage() {
  const { profile, projects, experiences } = portfolioData

  useEffect(() => {
    document.title = `${profile.name} — UI/UX Designer & Software Engineering`
  }, [profile.name])

  return (
    <div
      id="top"
      className="mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col gap-4 px-3 py-3 sm:px-5 sm:py-5 lg:px-6 lg:py-6"
    >
      {/* 1. Deskripsi & Profil */}
      <section
        aria-label="Perkenalan"
        className="relative rounded-[30px] bg-[var(--surface)]"
      >
        <header className="flex items-start justify-between gap-2">
          <TopLeftNotch className="gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold tracking-tight text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-5 items-center justify-center rounded-full border-[3.5px] border-[var(--fg)]"
              />
              <span>{profile.brandName}</span>
            </button>

            <ThemeToggle />

            {profile.available && (
              <span className="hidden items-center gap-1.5 text-xs font-medium text-[var(--accent-bright)] sm:inline-flex">
                <span
                  className="status-dot h-2 w-2 rounded-full bg-[var(--accent-bright)]"
                  aria-hidden="true"
                />
                <span>{profile.availabilityLabel}</span>
              </span>
            )}
          </TopLeftNotch>

          <TopRightNotch>
            <nav aria-label="Navigasi utama" className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => scrollToTarget('#work')}
                className="cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--fg)] sm:text-[13px]"
              >
                Karya
              </button>
              <button
                type="button"
                onClick={() => scrollToTarget('#experience')}
                className="cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--fg)] sm:text-[13px]"
              >
                Pengalaman
              </button>
            </nav>
          </TopRightNotch>
        </header>

        <div className="grid grid-cols-1 gap-8 px-6 pb-10 pt-8 sm:px-10 sm:pb-12 sm:pt-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-14 lg:pb-14 lg:pt-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <AvatarPortrait name={profile.name} location={profile.location} />
              <div>
                <h1 className="text-xl font-semibold tracking-[-0.02em] text-[var(--fg)] sm:text-2xl">
                  {profile.name}
                </h1>
                <div className="mt-0.5 text-sm text-[var(--fg-muted)]">
                  {profile.headline} · {profile.location}
                </div>
              </div>
            </div>

            <div className="mt-7 max-w-xl space-y-4 text-[15.5px] leading-[1.7] text-[var(--fg-secondary)] sm:text-[16.5px]">
              {profile.bioParagraphs.map((paragraph, pIdx) => (
                <p key={pIdx}>
                  {paragraph.map((part, idx) =>
                    part.strong ? (
                      <strong key={idx} className="font-semibold text-[var(--fg)]">
                        {part.text}
                      </strong>
                    ) : (
                      <span key={idx}>{part.text}</span>
                    ),
                  )}
                </p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={profile.dribbbleUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Dribbble RanggaNova"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              >
                <DribbbleIcon className="h-4 w-4" />
                <span>Dribbble</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                title={profile.email}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                title={profile.phoneDisplay}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroProjectShowcase projects={projects} />
          </div>
        </div>
      </section>

      {/* 2. Karya & Studi Kasus */}
      <ProjectsSection projects={projects} />

      {/* 3. Pengalaman */}
      <ExperienceSection items={experiences} />

      {/* Footer minimalis */}
      <footer className="flex flex-col items-center justify-between gap-2 rounded-[22px] bg-[var(--surface)] px-6 py-3.5 font-mono-meta text-xs text-[var(--fg-muted)] sm:flex-row sm:px-8">
        <span>
          © {CURRENT_YEAR} {profile.name.toLowerCase()} · {profile.location}
        </span>
        <button
          type="button"
          onClick={() => scrollToTarget(0)}
          className="inline-flex cursor-pointer items-center gap-1.5 text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
        >
          <span>atas</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </footer>
    </div>
  )
}
