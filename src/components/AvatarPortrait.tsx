import { X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'

interface AvatarPortraitProps {
  name: string
  location: string
}

export function AvatarPortrait({ name, location }: AvatarPortraitProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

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

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`Lihat logo ${name}`}
        className="group relative h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-full border border-[var(--border)] bg-black shadow-xs transition-transform duration-300 hover:scale-[1.05] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent)] sm:h-16 sm:w-16"
      >
        <img
          src="/logo-r.webp"
          alt={`Logo ${name}`}
          className="h-full w-full object-cover"
        />
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="w-full"
      >
        <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 shadow-2xl">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-black">
            <img
              src="/logo-r.webp"
              alt={`Logo ${name}`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-3 flex items-center justify-between px-1.5 pb-1">
            <div>
              <h1 id={titleId} className="text-sm font-semibold text-[var(--fg)]">
                {name}
              </h1>
              <p className="font-mono-meta text-xs text-[var(--fg-muted)]">{location}</p>
            </div>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Tutup pratinjau logo"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </>
  )
}
