import type { ReactNode } from 'react'
import { ChristmasSnow, ChristmasToggle } from './ChristmasMode'
import { Header, type Page } from './Header'
import { christmasModeAvailable, useChristmasMode } from './useChristmasMode'
import { Swirl } from './Swirl'

export function PageShell({
  page,
  children,
}: {
  page: Page
  children: ReactNode | ((state: { winter: boolean }) => ReactNode)
}) {
  const { enabled, showSnow, toggle } = useChristmasMode()
  const cv = page === 'cv'
  const fullSwirl = page === 'home'

  const controls = christmasModeAvailable ? (
    <ChristmasToggle enabled={enabled} onToggle={toggle} />
  ) : undefined

  const shellClass = cv
    ? 'page-shell cv'
    : 'crt-scanlines relative isolate grid min-h-dvh grid-rows-[auto_1fr] [--header-height:clamp(60px,10dvh,88px)] max-[620px]:[--header-height:4rem] max-[359px]:[--header-height:5rem] overflow-clip bg-background px-[6vw] max-[620px]:px-[5vw] pb-[clamp(16px,3dvh,32px)] font-sans text-[clamp(0.9375rem,1.25vw,1.125rem)]/[1.45] text-ink outline-none max-[360px]:text-sm [@media(max-height:620px)]:text-sm'

  return (
    <div id="home" className={shellClass} data-page={page} tabIndex={-1}>
      <Swirl
        paused={cv}
        fullOpacity={fullSwirl}
        fixed={cv || page === 'experience'}
      />
      <a
        href="#content"
        className="fixed -top-20 left-4 z-20 bg-surface p-2 focus:top-4 print:hidden"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('content')?.focus()
        }}
      >
        Skip to content
      </a>
      <Header page={page} controls={controls} />
      {typeof children === 'function'
        ? children({ winter: enabled })
        : children}
      {showSnow && <ChristmasSnow enabled={enabled} />}
    </div>
  )
}
