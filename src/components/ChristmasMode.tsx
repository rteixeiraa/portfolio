import { useEffect, useState } from 'react'
import { Icon } from './Icon'
import PixelSnow from './PixelSnow'

const reminderDurationMs = 10_000

export function ChristmasToggle({
  enabled,
  onToggle,
}: {
  enabled: boolean
  onToggle: () => void
}) {
  const [showReminder, setShowReminder] = useState(enabled)

  useEffect(() => {
    if (!showReminder) return

    const timer = window.setTimeout(
      () => setShowReminder(false),
      reminderDurationMs,
    )
    return () => window.clearTimeout(timer)
  }, [showReminder])

  function toggleChristmasMode() {
    setShowReminder(false)
    onToggle()
  }

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        className="header-toggle aria-pressed:text-primary"
        aria-label="Christmas mode"
        aria-pressed={enabled}
        title={enabled ? 'Turn off Christmas mode' : 'Turn on Christmas mode'}
        onClick={toggleChristmasMode}
      >
        <Icon name="snowflake" size={17} />
      </button>
      {enabled && showReminder && (
        <>
          <span className="pointer-events-none absolute top-full right-0 z-10 mt-2 font-serif text-[0.8125rem] leading-6 whitespace-nowrap text-primary italic xl:top-1/2 xl:right-auto xl:left-full xl:mt-0 xl:ml-6 xl:-translate-y-1/2 print:hidden">
            Click to disable Christmas mode
          </span>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 -left-3 z-10 h-[50px] w-[50px] overflow-visible text-primary print:hidden"
            viewBox="0 0 50 50"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M35 3C25-1 13 4 10 14 6 24 11 36 22 40c11 4 23-3 26-14 3-10-4-21-14-24-5-1-11 0-15 3" />
            <path
              className="xl:hidden"
              d="M44 46c1-3-3-2-3-4s-1-2-2-3m0 4v-4l4 2"
            />
            <path
              className="hidden xl:inline"
              d="M68 23c-5 2-4-4-8-4s-4 3-9 2m4-3-4 3 4 2"
            />
          </svg>
        </>
      )}
    </div>
  )
}

export function ChristmasSnow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 print:hidden"
    >
      <PixelSnow
        className="drop-shadow-[1px_1px_0_#52678580] dark:drop-shadow-none"
        color="#ffffff"
        density={0.16}
        speed={0.5}
        opacity={0.48}
        glow={0}
        twinkle={0}
        dpr={1}
        mouseInteraction={false}
      />
    </div>
  )
}
