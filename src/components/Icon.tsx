import {
  CodeXml,
  ExternalLink,
  Globe,
  Mail,
  Snowflake,
  type LucideIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'

const icons: Partial<Record<string, LucideIcon>> = {
  snowflake: Snowflake,
  mail: Mail,
  globe: Globe,
  'external-link': ExternalLink,
}

const originalArtwork: Partial<Record<string, ReactNode>> = {
  github: (
    <path d="M9 20c-4 1-4-2-6-2m12 4v-3.8c0-1-.4-1.7-.8-2.1 2.8-.3 5.8-1.4 5.8-6.2 0-1.4-.5-2.5-1.3-3.4.1-.4.6-1.7-.2-3.3 0 0-1.1-.4-3.6 1.3a12 12 0 0 0-6 0C6.4 2.8 5.3 3.2 5.3 3.2c-.8 1.6-.3 2.9-.2 3.3a5 5 0 0 0-1.3 3.4c0 4.8 3 5.9 5.8 6.2-.4.4-.8 1.2-.8 2.1V22" />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 10.5v6.3m4-6.3v6.3m0-3.8a2.5 2.5 0 0 1 5 0v3.8" />
      <circle cx="7.5" cy="7.3" r=".65" fill="currentColor" />
    </>
  ),
}

// Small integer steps keep the silhouettes readable at toolbar sizes.
const pixelPaths: Partial<Record<string, string>> = {
  sun: 'M9 0h2v3H9zM9 17h2v3H9zM0 9h3v2H0zM17 9h3v2h-3zM2 2h3v3H2zM15 2h3v3h-3zM2 15h3v3H2zM15 15h3v3h-3zM7 4h6v2h2v2h1v5h-2v2h-2v1H8v-1H6v-2H4V8h1V6h2zM8 7H7v2H6v3h2v1h4v-1h2V9h-1V7z',
  moon: 'M7 1h5v2h-2v2H9v4h2v2h2v1h4v-2h2v4h-2v2h-2v2h-3v1H7v-1H5v-2H3v-2H1V7h2V5h2V3h2z',
  pause: 'M4 3h4v14H4zM12 3h4v14h-4z',
  play: 'M4 2h3v2h3v2h3v2h3v4h-3v2h-3v2H7v2H4z',
  close:
    'M3 3h3v3h3v2h2V6h3V3h3v3h-2v3h-2v2h2v3h2v3h-3v-3h-3v-2H9v2H6v3H3v-3h2v-3h2V9H5V6H3z',
  'chevron-left': 'M11 3h4v3h-3v3H9v2h3v3h3v3h-4v-2H8v-3H5V8h3V5h3z',
  'chevron-right': 'M9 3H5v3h3v3h3v2H8v3H5v3h4v-2h3v-3h3V8h-3V5H9z',
  tcp: 'M7 4H5v2H3v2H1v4h2v2h2v2h2v-3H5v-2H3V9h2V7h2zM13 4h2v2h2v2h2v4h-2v2h-2v2h-2v-3h2v-2h2V9h-2V7h-2zM11 2h2v4h-1v4h-1v4h-1v4H8v-4h1v-4h1V6h1z',
  elio: 'M14 1h5v5h-2v2h-2v2h-2v2h-2v2h2v2h-3v-2H8v2H6v2H4v1H1v-3h2v-2h2v-2h1v-2H4V7h2v2h2V7h2V5h2V3h2zM15 4v2h-2v2h-2v2h-1v1h2V9h2V7h2V5h1V4z',
  flow: 'M1 2h6v2h3v2h3v2h5v5h-5v1h-3v2H7v2H1v-6h2V8H1zM3 4v2h2V4zM5 8v4h2v2h2v-2h3V8H9V6H7v2zM3 14v2h2v-2z',
  color:
    'M7 1h6v6h-1v2h2v2h1v2h4v6h-6v-2H7v2H1v-6h4v-2h1V9h2V7H7zM9 7v3H8v2H7v3h6v-3h-1v-2h-1V7z',
  pulse:
    'M0 9h5V6h1V3h3v4h1v4h1v3h1v-3h1V8h3v2h4v2h-5v2h-1v3h-4v-3H9v-3H8V8H7v3H0z',
  sushi:
    'M5 2h10v1h2v2h2v10h-2v2h-3v1H6v-1H3v-2H1V5h2V3h2zM5 5v1H3v2h2v1h10V8h2V6h-2V5zM7 6h6v2H7zM3 10v4h2v1h10v-1h2v-4h-2v1H5v-1z',
  serial:
    'M1 4h18v6h-1v4h-2v2H4v-2H2v-4H1zM3 6v3h1v4h1v1h10v-1h1V9h1V6zM5 7h2v2H5zM9 7h2v2H9zM13 7h2v2h-2zM7 10h2v2H7zM11 10h2v2h-2z',
}

export function Icon({
  name,
  size = 18,
  className,
}: {
  name: string
  size?: number
  className?: string
}) {
  const path = pixelPaths[name]
  if (path)
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 20 20"
        fill="currentColor"
        fillRule="evenodd"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={className}
      >
        <path d={path} />
      </svg>
    )
  const artwork = originalArtwork[name]
  if (artwork) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
        {artwork}
      </svg>
    )
  }

  const Glyph = icons[name] ?? CodeXml
  return (
    <Glyph
      size={size}
      strokeWidth={1.65}
      aria-hidden="true"
      className={className}
    />
  )
}
