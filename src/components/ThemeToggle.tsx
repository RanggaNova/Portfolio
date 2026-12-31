import { Moon, Sun } from 'lucide-react'
import { useEffect } from 'react'

type Scheme = 'light' | 'dark'

const STORAGE_KEY = 'portfolio-theme-v2'

function readStoredScheme(): Scheme {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function applyMetaScheme(scheme: Scheme) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
  if (meta) {
    meta.content = scheme
  }
}

export function ThemeToggle() {
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return
      applyMetaScheme(readStoredScheme())
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const handleToggle = () => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
    const current: Scheme = meta?.content === 'dark' ? 'dark' : 'light'
    const next: Scheme = current === 'dark' ? 'light' : 'dark'

    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage unavailable; still apply to current page
    }
    applyMetaScheme(next)
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="theme-toggle-btn inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <span className="theme-option-dark items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--fg)]" aria-hidden="true" />
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="theme-option-light items-center gap-1.5">
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--fg)]" aria-hidden="true" />
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  )
}
