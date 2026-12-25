import { useEffect, useLayoutEffect, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { Icon } from './Icon'

const preferenceKey = 'portfolio-theme'
const themeTransitionDurationMs = 500
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

function savedTheme() {
  try {
    const value = localStorage.getItem(preferenceKey)
    if (value === 'light' || value === 'dark') return value
  } catch {
    /* Storage may be disabled. */
  }
  return null
}

export function ThemeToggle() {
  const [preference, setPreference] = useState(savedTheme)
  const [systemDark, setSystemDark] = useState(systemTheme.matches)
  const theme = preference ?? (systemDark ? 'dark' : 'light')
  useEffect(() => {
    const followSystem = () => setSystemDark(systemTheme.matches)
    const syncPreference = (event: StorageEvent) => {
      if (event.key === preferenceKey || event.key === null)
        setPreference(savedTheme())
    }
    followSystem()
    systemTheme.addEventListener('change', followSystem)
    window.addEventListener('storage', syncPreference)
    return () => {
      systemTheme.removeEventListener('change', followSystem)
      window.removeEventListener('storage', syncPreference)
    }
  }, [])
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        'content',
        getComputedStyle(document.documentElement)
          .getPropertyValue('--paper')
          .trim(),
      )
  }, [theme])
  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const next = theme === 'light' ? 'dark' : 'light'
    const applyTheme = () => {
      setPreference(next)
      try {
        localStorage.setItem(preferenceKey, next)
      } catch {
        /* The theme still applies to this visit. */
      }
    }

    if (
      typeof document.startViewTransition !== 'function' ||
      reducedMotion.matches
    ) {
      applyTheme()
      return
    }

    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )

    // flushSync ensures the new theme commits before the View Transition captures the "new" snapshot
    const transition = document.startViewTransition(() => {
      flushSync(applyTheme)
    })

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: themeTransitionDurationMs,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
      .catch(() => {
        /* Transition was skipped or interrupted; the new theme is already applied. */
      })
  }
  return (
    <button
      type="button"
      className="icon-control"
      aria-label="Dark mode"
      aria-pressed={theme === 'dark'}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      onClick={toggleTheme}
    >
      <Icon name={theme === 'light' ? 'moon' : 'sun'} size={17} />
    </button>
  )
}
