import { useEffect, useRef } from 'react'

const width = 360
const height = 208
const dither = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const palettes = {
  light: [0xf6eed5, 0xf1debe, 0xf0bb98, 0xc6c6d9, 0x94abd5, 0x6987c0, 0x476497],
  dark: [0x101b35, 0x142654, 0x213d78, 0x30529a, 0x779ed9, 0xefb691, 0xffebc5],
}

function createPainter(context: CanvasRenderingContext2D) {
  const image = context.createImageData(width, height)
  const pixels = image.data
  const field = new Float32Array(width * height)
  const ripple = new Float32Array(field.length)
  const weight = new Float32Array(field.length)
  const threshold = new Float32Array(field.length)
  // The spiral geometry and ordered dithering stay fixed as the phase advances.
  for (let y = 0, k = 0; y < height; y++)
    for (let x = 0; x < width; x++, k++) {
      const u = x - 278,
        v = y - 99,
        distance = Math.hypot(u, v)
      field[k] =
        distance * 0.061 +
        2 * Math.atan2(v, u) +
        0.65 * Math.sin(0.033 * x + 0.043 * y)
      ripple[k] = 0.023 * x - 0.029 * y
      weight[k] = Math.min(1, 0.55 + distance / 30)
      threshold[k] = dither[(y % 4) * 4 + (x % 4)] / 16
      pixels[k * 4 + 3] = 255
    }
  return (phase: number) => {
    const dark = document.documentElement.dataset.theme === 'dark'
    const palette = dark ? palettes.dark : palettes.light
    for (let k = 0; k < field.length; k++) {
      const angle = field[k] - phase + 1.12 * Math.sin(ripple[k] + phase * 0.68)
      const t =
        2.58 +
        2.04 * Math.sin(angle) +
        0.72 * Math.cos(2 * angle + phase * 0.47) +
        0.56 * Math.sin(4 * angle) +
        0.37 * Math.cos(7 * angle)
      const color =
        palette[
          Math.min(
            palette.length - 1,
            Math.max(0, Math.floor(t * weight[k] + threshold[k])),
          )
        ]
      pixels[4 * k] = color >> 16
      pixels[4 * k + 1] = (color >> 8) & 255
      pixels[4 * k + 2] = color & 255
    }
    context.putImageData(image, 0, 0)
  }
}
export function Swirl({
  paused,
  fullOpacity = false,
  fixed = false,
}: {
  paused: boolean
  fullOpacity?: boolean
  fixed?: boolean
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const phase = useRef(0)
  useEffect(() => {
    const ctx = ref.current?.getContext('2d', { alpha: false })
    if (!ctx) return
    const paint = createPainter(ctx)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0,
      last = 0
    const tick = (now: number) => {
      if (now - last >= 1000 / 24) {
        phase.current += Math.min(now - last, 100) * 0.00052
        paint(phase.current)
        last = now
      }
      frame = requestAnimationFrame(tick)
    }
    const refresh = () => {
      cancelAnimationFrame(frame)
      if (document.hidden) return
      paint(phase.current)
      if (!paused && !reduced.matches) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    const observer = new MutationObserver(refresh)
    observer.observe(document.documentElement, {
      attributeFilter: ['data-theme'],
    })
    document.addEventListener('visibilitychange', refresh)
    reduced.addEventListener('change', refresh)
    refresh()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('visibilitychange', refresh)
      reduced.removeEventListener('change', refresh)
    }
  }, [paused])
  return (
    <div
      aria-hidden="true"
      className={[
        'pointer-events-none inset-0 -z-20 print:hidden',
        fixed ? 'fixed' : 'absolute',
        paused
          ? 'opacity-[0.13]'
          : fullOpacity
            ? 'opacity-100'
            : 'opacity-[0.22]',
      ].join(' ')}
    >
      <canvas
        ref={ref}
        width={width}
        height={height}
        className={`size-full object-cover object-[77%_center] [image-rendering:pixelated] ${fullOpacity ? 'max-[620px]:h-[58%]' : ''}`}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--paper)_82%,transparent),color-mix(in_srgb,var(--paper)_76%,transparent)_40%,transparent_84%),linear-gradient(color-mix(in_srgb,var(--paper)_80%,transparent),transparent_25%,transparent_72%,color-mix(in_srgb,var(--paper)_80%,transparent))] max-[620px]:bg-[linear-gradient(color-mix(in_srgb,var(--paper)_80%,transparent),color-mix(in_srgb,var(--paper)_78%,transparent)_42%,transparent_76%,color-mix(in_srgb,var(--paper)_65%,transparent))] max-[620px]:[[data-page=home]_&]:bg-[linear-gradient(var(--paper),transparent_24%,color-mix(in_srgb,var(--paper)_18%,transparent)_32%,var(--paper)_55%)]" />
    </div>
  )
}
