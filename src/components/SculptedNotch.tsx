import type { ReactNode } from 'react'

interface ConcaveCornerProps {
  position: 'top-left' | 'top-right'
  size?: number
  className?: string
}

export function ConcaveCorner({
  position,
  size = 24,
  className = '',
}: ConcaveCornerProps) {
  const path =
    position === 'top-left'
      ? `M 0 0 L ${size} 0 A ${size} ${size} 0 0 0 0 ${size} Z`
      : `M ${size} 0 L 0 0 A ${size} ${size} 0 0 1 ${size} ${size} Z`

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path d={path} fill="var(--bg)" />
    </svg>
  )
}

interface TopLeftNotchProps {
  children: ReactNode
  className?: string
}

export function TopLeftNotch({ children, className = '' }: TopLeftNotchProps) {
  return (
    <div
      className={`relative inline-flex items-center rounded-br-[24px] bg-[var(--bg)] pb-3 pr-5 pt-1 ${className}`}
    >
      {children}
      <ConcaveCorner position="top-left" size={24} className="absolute -right-[24px] top-0" />
      <ConcaveCorner position="top-left" size={24} className="absolute -bottom-[24px] left-0" />
    </div>
  )
}

interface TopRightNotchProps {
  children: ReactNode
  className?: string
}

export function TopRightNotch({ children, className = '' }: TopRightNotchProps) {
  return (
    <div
      className={`relative inline-flex items-center rounded-bl-[24px] bg-[var(--bg)] pb-3 pl-5 pt-1 ${className}`}
    >
      {children}
      <ConcaveCorner position="top-right" size={24} className="absolute -left-[24px] top-0" />
      <ConcaveCorner position="top-right" size={24} className="absolute -bottom-[24px] right-0" />
    </div>
  )
}
