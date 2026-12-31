import type { ProjectItem } from '../data/portfolio'

interface ProjectArtworkProps {
  artworkId: NonNullable<ProjectItem['artworkId']>
  large?: boolean
}

export function ProjectArtwork({ artworkId, large = false }: ProjectArtworkProps) {
  const scaleClass = large ? 'p-6 sm:p-9' : 'p-5 sm:p-7'

  switch (artworkId) {
    case 'isms':
      return (
        <div
          className={`relative flex aspect-16/9 w-full items-center justify-center overflow-hidden ${scaleClass}`}
          style={{
            background:
              'linear-gradient(135deg, light-dark(#f0f5f3, #101614) 0%, light-dark(#dfeCE7, #151f1c) 100%)',
          }}
        >
          <div className="w-full max-w-[440px] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 shadow-sm sm:p-5">
            <div className="border-b border-[var(--border)] pb-2.5 text-xs font-semibold text-[var(--fg)]">
              Alur Persetujuan Kebijakan
            </div>
            <div className="mt-3 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[var(--fg)]">1. Navigasi Beranda Lintas Peran</span>
                <span className="font-mono-meta text-[10px] text-[var(--accent)]">9 / 9 peran</span>
              </div>
              <div className="flex items-center justify-between text-[var(--fg-secondary)]">
                <span>2. Review &amp; Digital Sign-Off</span>
                <span className="font-mono-meta text-[10px] text-[var(--fg-muted)]">Disetujui</span>
              </div>
              <div className="flex items-center justify-between text-[var(--fg-secondary)]">
                <span>3. Asisten AI Kepatuhan ISMS</span>
                <span className="font-mono-meta text-[10px] text-[var(--fg-muted)]">Siap</span>
              </div>
            </div>
          </div>
        </div>
      )

    case 'laingroup':
      return (
        <div
          className={`relative flex aspect-16/9 w-full items-center justify-center overflow-hidden ${scaleClass}`}
          style={{
            background:
              'linear-gradient(135deg, light-dark(#f5f2eb, #151412) 0%, light-dark(#e9e2d4, #1d1b17) 100%)',
          }}
        >
          <div className="grid w-full max-w-[440px] grid-cols-[1.2fr_0.8fr] gap-3">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 shadow-sm">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              </div>
              <div className="mt-3.5 text-sm font-semibold tracking-tight text-[var(--fg)]">
                Global Brand System
              </div>
              <div className="mt-2 h-1.5 w-4/5 rounded-full bg-[var(--bg-subtle)]" />
              <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-[var(--bg-subtle)]" />
              <div className="mt-3.5 h-5 w-20 rounded-md bg-[var(--badge-bg)]" />
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 shadow-sm">
              <span className="font-mono-meta text-[10px] text-[var(--fg-muted)]">Responsive</span>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-mono-meta text-[10px] text-[var(--fg)]">
                  <span>Desktop</span>
                  <span className="text-[var(--accent)]">1440px</span>
                </div>
                <div className="flex items-center justify-between font-mono-meta text-[10px] text-[var(--fg-secondary)]">
                  <span>Mobile</span>
                  <span>390px</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )

    case 'dribbble-ui':
      return (
        <div
          className={`relative flex aspect-16/9 w-full items-center justify-center overflow-hidden ${scaleClass}`}
          style={{
            background:
              'linear-gradient(135deg, light-dark(#f3f1f6, #141218) 0%, light-dark(#e7e2ee, #1b1822) 100%)',
          }}
        >
          <div className="grid w-full max-w-[440px] grid-cols-3 gap-2.5">
            {['Brand Landing', 'SaaS Web UI', 'Design System'].map((shot, idx) => (
              <div
                key={shot}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 shadow-sm"
              >
                <div className="flex h-14 items-end rounded-lg bg-[var(--surface)] p-2">
                  <span
                    className={`h-2 rounded-full ${
                      idx === 0
                        ? 'w-3/4 bg-[var(--fg)]'
                        : idx === 1
                          ? 'w-2/3 bg-[var(--accent)]'
                          : 'w-4/5 bg-[var(--fg-muted)]'
                    }`}
                  />
                </div>
                <div className="mt-2.5 font-mono-meta text-[10px] font-medium text-[var(--fg)]">
                  {shot}
                </div>
              </div>
            ))}
          </div>
        </div>
      )

    case 'react-handoff':
      return (
        <div
          className={`relative flex aspect-16/9 w-full items-center justify-center overflow-hidden ${scaleClass}`}
          style={{
            background:
              'linear-gradient(135deg, light-dark(#17191d, #0f1115) 0%, light-dark(#22262e, #171a21) 100%)',
          }}
        >
          <div className="w-full max-w-[440px] space-y-1.5 rounded-xl border border-white/10 bg-black/30 p-4 font-mono-meta text-[11px] leading-relaxed text-white/85 sm:p-5 sm:text-xs">
            <div className="flex items-center gap-1.5 pb-1.5">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
            </div>
            <div>
              <span className="text-emerald-400">const</span> Card = () =&gt; (
            </div>
            <div className="pl-3 text-white/80">
              &lt;section className=&quot;grid gap-4 rounded-3xl&quot;&gt;
            </div>
            <div className="pl-6 text-emerald-300/90">✓ Spacing &amp; layout verified</div>
            <div>)</div>
          </div>
        </div>
      )

    case 'firasat':
      return (
        <div
          className={`relative flex aspect-16/9 w-full items-center justify-center overflow-hidden ${scaleClass}`}
          style={{
            background:
              'linear-gradient(135deg, light-dark(#eef4f5, #111619) 0%, light-dark(#dde9ec, #161f24) 100%)',
          }}
        >
          <div className="w-full max-w-[440px] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 shadow-sm sm:p-5">
            <div className="text-xs font-semibold text-[var(--fg)]">
              Serial Rena Nene &amp; GoDuploTv
            </div>

            <div className="mt-3.5 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="w-12 font-mono-meta text-[10px] text-[var(--fg-muted)]">Anim</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--surface)]">
                  <div className="h-full w-4/5 rounded-full bg-[var(--accent)]" />
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-12 font-mono-meta text-[10px] text-[var(--fg-muted)]">Poster</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--surface)]">
                  <div className="ml-6 h-full w-2/3 rounded-full bg-[var(--fg)] opacity-75" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )
  }
}
