import { useCallback, useEffect, useState } from 'react'

export const christmasModeAvailable =
  import.meta.env.VITE_CHRISTMAS_MODE !== 'false'

const preferenceKey = 'portfolio-christmas-mode'
const snowFadeMs = 300
type Mode = 'enabled' | 'fading' | 'disabled'

function savedChristmasMode() {
  try {
    return localStorage.getItem(preferenceKey) !== 'off'
  } catch {
    return true
  }
}

export function useChristmasMode() {
  const [mode, setMode] = useState<Mode>(() =>
    christmasModeAvailable && savedChristmasMode() ? 'enabled' : 'disabled',
  )
  const enabled = mode === 'enabled'

  const setEnabled = useCallback((next: boolean) => {
    if (next) {
      setMode('enabled')
      return
    }
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    setMode((current) =>
      reducedMotion || current === 'disabled' ? 'disabled' : 'fading',
    )
  }, [])

  useEffect(() => {
    if (mode !== 'fading') return

    // Keep the snow mounted until its opacity transition finishes.
    const timer = window.setTimeout(
      () => setMode((current) => (current === 'fading' ? 'disabled' : current)),
      snowFadeMs,
    )
    return () => window.clearTimeout(timer)
  }, [mode])

  useEffect(() => {
    if (!christmasModeAvailable) return

    const syncPreference = (event: StorageEvent) => {
      if (event.key === preferenceKey || event.key === null)
        setEnabled(savedChristmasMode())
    }
    window.addEventListener('storage', syncPreference)
    return () => window.removeEventListener('storage', syncPreference)
  }, [setEnabled])

  function toggle() {
    const next = !enabled
    setEnabled(next)
    try {
      localStorage.setItem(preferenceKey, next ? 'on' : 'off')
    } catch {
      /* Christmas mode still works for this visit. */
    }
  }

  return { enabled, showSnow: mode !== 'disabled', toggle }
}
