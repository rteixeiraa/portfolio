import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { id: 'home', key: 'h', label: 'Home', href: '/#home' },
  { id: 'projects', key: 'p', label: 'Projects', href: '/#projects' },
  { id: 'experience', key: 'e', label: 'Experience', href: '/#experience' },
] as const

export type Page = (typeof links)[number]['id'] | 'cv'

export function Header({
  page,
  controls,
}: {
  page: Page
  controls?: ReactNode
}) {
  const navigation = useRef<HTMLElement>(null)
  const underline = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const nav = navigation.current
    const line = underline.current
    const active = nav?.querySelector('[aria-current="page"]')
    if (!nav || !line || !active) return

    const alignUnderline = () => {
      const { left, width } = active.getBoundingClientRect()
      line.style.transform = `translateX(${left - nav.getBoundingClientRect().left}px)`
      line.style.width = `${width}px`
    }

    alignUnderline()
    const observer = new ResizeObserver(alignUnderline)
    observer.observe(nav)
    observer.observe(active)
    return () => observer.disconnect()
  }, [page])

  useEffect(() => {
    const navigate = (event: KeyboardEvent) => {
      const element = event.target
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.isComposing ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      )
        return
      if (
        element instanceof HTMLElement &&
        (element.isContentEditable ||
          element.closest(
            'input, textarea, select, [role="textbox"], dialog[open]',
          ))
      )
        return
      const link = links.find(({ key }) => key === event.key)
      if (!link) return
      document.getElementById(`${link.id}-link`)?.click()
      if (link.id === 'home')
        document.getElementById('home')?.focus({ preventScroll: true })
    }
    window.addEventListener('keydown', navigate)
    return () => {
      window.removeEventListener('keydown', navigate)
    }
  }, [])

  const cv = page === 'cv'

  return (
    <header
      className={[
        'flex items-center gap-[clamp(20px,3vw,44px)] font-mono text-[clamp(0.875rem,1.2vw,1.1rem)]/[1.4] max-[620px]:gap-[3vw] max-[359px]:grid max-[359px]:grid-cols-[1fr_auto] max-[359px]:grid-rows-[46px_34px] max-[359px]:gap-0 print:hidden',
        cv
          ? 'border-b border-line pt-[1.15rem] pb-[1.025rem] min-[501px]:pt-[1.6rem] min-[501px]:pb-[1.225rem]'
          : 'h-[var(--header-height)]',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <a
        className="monogram no-underline max-[620px]:text-[1.85rem]"
        aria-label="Rodrigo Teixeira home"
        href="/#home"
      >
        rt<span className="brand-accent">.</span>
      </a>
      <nav
        ref={navigation}
        aria-label="Portfolio"
        className="relative mr-auto flex items-center gap-[clamp(16px,2vw,32px)] max-[620px]:gap-[3.5vw] max-[620px]:text-[clamp(0.75rem,3.35vw,0.9375rem)] max-[359px]:col-span-full max-[359px]:row-start-2 max-[359px]:gap-6 max-[359px]:text-[clamp(12px,3.6vw,15px)]"
      >
        {links.map(({ id, key, label, href }) => (
          <a
            key={id}
            id={`${id}-link`}
            href={href}
            className="py-1.5 no-underline transition-colors aria-[current]:text-primary motion-reduce:transition-none"
            aria-keyshortcuts={key}
            aria-current={page === id ? 'page' : undefined}
          >
            {label}
          </a>
        ))}
        {!cv && (
          <span
            ref={underline}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-0.5 bg-primary transition-[transform,width] duration-300 ease-out motion-reduce:transition-none"
          />
        )}
      </nav>
      <div className="flex items-center gap-[0.55rem] max-[620px]:gap-1.5 max-[359px]:col-start-2 max-[359px]:row-start-1">
        <ThemeToggle />
        {controls}
      </div>
    </header>
  )
}
