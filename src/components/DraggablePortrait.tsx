import { animatePortraitReturn } from './portraitReturn'
import { PolaroidChristmasDecor } from './PolaroidChristmasDecor'
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import type { PointerEvent, RefObject } from 'react'
import newYear from '../assets/new-year.webp'
import newYearStill from '../assets/new-year-still.webp'
import portrait from '../assets/rodrigo.webp'

type Point = { x: number; y: number }
// Store a fraction of the available width so a pin survives viewport changes.
type Pin = { horizontal: number; top: number }
type Drag = {
  id: number
  start: Point
  pointer: Point
  grip: Point
  moved: boolean
}

const newYearAvailable = import.meta.env.VITE_NEW_YEAR_MODE === 'true'
const storageKey = 'portfolio-portrait-pin'
const inset = 12
const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(value, max))

function readPin(): Pin | null {
  try {
    const pin = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (pin && Number.isFinite(pin.horizontal) && Number.isFinite(pin.top))
      return pin
  } catch {
    /* Ignore an unavailable or outdated saved position. */
  }
  return null
}

function visibleOffset(element: HTMLElement): Point {
  // Browsers omit the second component when the vertical translation is zero.
  const [x = 0, y = 0] =
    getComputedStyle(element)
      .translate.match(/-?[\d.]+/g)
      ?.map(Number) ?? []
  return { x, y }
}

function measure(slot: HTMLDivElement) {
  const rect = slot.getBoundingClientRect()
  return {
    origin: { x: rect.left + window.scrollX, y: rect.top + window.scrollY },
    // Keep the part of the fanned hand above the photo within reach.
    top: inset + (slot.querySelector('picture') ? rect.height * 0.14 : 0),
    travel: Math.max(
      1,
      document.documentElement.clientWidth - rect.width - 2 * inset,
    ),
    bottom: Math.max(inset, document.body.offsetHeight - rect.height - inset),
  }
}

function locate(pin: Pin | null, bounds: ReturnType<typeof measure>): Point {
  return pin
    ? {
        x: inset + clamp(pin.horizontal, 0, 1) * bounds.travel,
        y: clamp(pin.top, bounds.top, bounds.bottom),
      }
    : bounds.origin
}

export function DraggablePortrait({
  mascot,
  winter = false,
  className = '',
}: {
  mascot: RefObject<HTMLButtonElement | null>
  winter?: boolean
  className?: string
}) {
  const slot = useRef<HTMLDivElement>(null)
  const photo = useRef<HTMLButtonElement>(null)
  const interrupt = useRef<(() => void) | null>(null)
  const returnSlide = useRef<Animation | null>(null)
  const drag = useRef<Drag | null>(null)
  const frame = useRef(0)
  const [pin, setPin] = useState(readPin)
  const [held, setHeld] = useState(false)
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 })

  useLayoutEffect(() => {
    const anchor = slot.current!
    const update = () => {
      if (drag.current?.moved) return
      const bounds = measure(anchor)
      const point = locate(pin, bounds)
      setOffset({ x: point.x - bounds.origin.x, y: point.y - bounds.origin.y })
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    observer.observe(anchor)
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [pin, held])

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current)
      returnSlide.current?.cancel()
    },
    [],
  )

  const savePin = useCallback((next: Pin | null) => {
    setPin(next)
    try {
      if (next) localStorage.setItem(storageKey, JSON.stringify(next))
      else localStorage.removeItem(storageKey)
    } catch {
      /* Dragging still works for this visit. */
    }
  }, [])

  const preservePosition = useCallback(
    ({ x, y }: Point, bounds: ReturnType<typeof measure>) => {
      savePin(
        Math.hypot(x, y) < 2
          ? null
          : {
              horizontal: (bounds.origin.x + x - inset) / bounds.travel,
              top: bounds.origin.y + y,
            },
      )
      setOffset({ x, y })
    },
    [savePin],
  )

  useEffect(() => {
    if (!pin || held) return
    let stop: (() => void) | undefined
    const timer = window.setTimeout(() => {
      const anchor = slot.current
      const target = photo.current
      const runner = mascot.current
      if (!anchor || !target || !runner || drag.current) return
      const bounds = measure(anchor)
      const point = locate(pin, bounds)
      const offset = {
        x: point.x - bounds.origin.x,
        y: point.y - bounds.origin.y,
      }
      if (
        Math.hypot(offset.x, offset.y) < 2 ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        savePin(null)
        return
      }
      stop = animatePortraitReturn(runner, target, anchor, offset, () =>
        savePin(null),
      )
      // Preserve the photo's current position if its return is interrupted.
      interrupt.current = () => {
        const offset = visibleOffset(target)
        stop?.()
        interrupt.current = null
        preservePosition(offset, measure(anchor))
      }
    }, 10_000)
    const resize = () => interrupt.current?.()
    window.addEventListener('resize', resize)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', resize)
      interrupt.current = null
      stop?.()
    }
  }, [pin, held, mascot, preservePosition, savePin])

  function start(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return
    const bounds = measure(slot.current!)
    const { origin } = bounds
    const { x, y } = visibleOffset(event.currentTarget)
    const position = { x: origin.x + x, y: origin.y + y }
    interrupt.current?.()
    if (returnSlide.current) {
      returnSlide.current.cancel()
      returnSlide.current = null
      preservePosition({ x, y }, bounds)
    }
    const pointer = { x: event.clientX, y: event.clientY }
    drag.current = {
      id: event.pointerId,
      start: pointer,
      pointer,
      moved: false,
      grip: { x: event.pageX - position.x, y: event.pageY - position.y },
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setHeld(true)
  }

  function dragPosition(active: Drag, bounds: ReturnType<typeof measure>) {
    return {
      horizontal: clamp(
        (active.pointer.x + window.scrollX - active.grip.x - inset) /
          bounds.travel,
        0,
        1,
      ),
      top: clamp(
        active.pointer.y + window.scrollY - active.grip.y,
        bounds.top,
        bounds.bottom,
      ),
    }
  }

  function track() {
    const active = drag.current
    if (!active?.moved) return
    // Edge scrolling lets visitors drag the photo below the fold.
    const edge = 48
    const y = active.pointer.y
    const speed =
      y < edge ? y - edge : Math.max(0, y - window.innerHeight + edge)
    if (speed) window.scrollBy(0, clamp(speed / 3, -16, 16))
    const bounds = measure(slot.current!)
    const position = locate(dragPosition(active, bounds), bounds)
    setOffset({
      x: position.x - bounds.origin.x,
      y: position.y - bounds.origin.y,
    })
    frame.current = requestAnimationFrame(track)
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const active = drag.current
    if (!active || event.pointerId !== active.id) return
    active.pointer = { x: event.clientX, y: event.clientY }
    if (
      !active.moved &&
      Math.hypot(
        event.clientX - active.start.x,
        event.clientY - active.start.y,
      ) >= 3
    ) {
      active.moved = true
      track()
    }
  }

  function finish(event: PointerEvent<HTMLButtonElement>, dropped: boolean) {
    const active = drag.current
    if (!active || active.id !== event.pointerId) return
    cancelAnimationFrame(frame.current)
    drag.current = null
    if (dropped && active.moved) {
      active.pointer = { x: event.clientX, y: event.clientY }
      savePin(dragPosition(active, measure(slot.current!)))
    }
    setHeld(false)
  }

  function reset() {
    const target = photo.current
    if (!target || returnSlide.current) return
    const { x, y } = visibleOffset(target)
    interrupt.current?.()
    savePin(null)
    target.focus({ preventScroll: true })
    if (
      Math.hypot(x, y) < 2 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return

    const slide = target.animate(
      [{ translate: `${x}px ${y}px` }, { translate: '0px 0px' }],
      { duration: 420, easing: 'ease-out' },
    )
    returnSlide.current = slide
    slide.onfinish = () => {
      if (returnSlide.current === slide) returnSlide.current = null
    }
  }
  return (
    <div
      className={`relative m-0 aspect-[3/4] w-[min(15.6vw,24dvh)] max-[620px]:w-[var(--photo-width)] ${className}`}
      ref={slot}
    >
      {pin && (
        <button
          className="absolute inset-0 cursor-pointer rounded-sm border border-dashed border-muted-foreground bg-transparent font-mono text-xs text-muted-foreground hover:text-primary"
          type="button"
          onClick={reset}
        >
          Return photo
        </button>
      )}
      <button
        className="absolute inset-0 z-[4] size-full touch-none rotate-[4deg] cursor-grab appearance-none border-0 bg-transparent p-0 drop-shadow-[0_5px_#101b3580] transition-transform duration-[220ms] ease-[cubic-bezier(0.2,0.9,0.2,1.3)] select-none [--step:clamp(3px,0.36vw,7px)] data-[held=true]:scale-105 data-[held=true]:-rotate-[3deg] data-[held=true]:cursor-grabbing data-[held=true]:drop-shadow-[0_10px_#101b3560] motion-reduce:transition-none motion-reduce:data-[held=true]:rotate-[4deg]"
        type="button"
        ref={photo}
        tabIndex={-1}
        data-held={held}
        style={{ translate: `${offset.x}px ${offset.y}px` }}
        title="Drag to move · Double-click to return"
        aria-describedby="portrait-help"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={(event) => finish(event, true)}
        onPointerCancel={(event) => finish(event, false)}
        onLostPointerCapture={(event) => finish(event, false)}
        onDoubleClick={reset}
      >
        <span className="pixel-bezel block size-full bg-[#fffdf6] p-[min(0.78vw,1.2dvh)] pb-[min(2.65vw,4.1dvh)] shadow-[inset_0_calc(-1*var(--step))_#d3cebb] max-[620px]:p-[5%] max-[620px]:pb-[17%]">
          <img
            src={portrait}
            alt="Rodrigo Teixeira outdoors by the water"
            width="535"
            height="800"
            draggable={false}
            className="pixel-bezel block size-full object-cover object-[50%_46%] [--step:clamp(2px,0.24vw,4px)]"
            fetchPriority="high"
          />
        </span>
        <PolaroidChristmasDecor enabled={winter} />
        {newYearAvailable && !winter && (
          <picture className="pointer-events-none absolute after:pointer-events-auto after:absolute after:inset-x-[7%] after:bottom-[6%] after:h-1/2 -top-[40%] -left-[4%] w-[108%] drop-shadow-[0_5px_4px_#101b3533]">
            <source
              media="(prefers-reduced-motion: reduce)"
              srcSet={newYearStill}
            />
            <img
              src={newYear}
              width="288"
              height="228"
              alt=""
              draggable={false}
              className="block h-auto w-full"
            />
          </picture>
        )}
      </button>
      <span className="sr-only" id="portrait-help">
        Drag and release the photo. The mascot brings it back after ten seconds.
      </span>
    </div>
  )
}
