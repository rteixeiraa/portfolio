import { useRef } from 'react'
import { CvLinks } from '../components/CvLinks'
import { ContactLinks } from '../components/ContactLinks'
import { DraggablePortrait } from '../components/DraggablePortrait'
import { PortfolioMascot } from '../components/PortfolioMascot'
import ball from '../assets/ball.svg'

export function About({ winter }: { winter: boolean }) {
  const mascot = useRef<HTMLButtonElement>(null)
  const football = useRef<HTMLSpanElement>(null)

  return (
    <section className="relative flex items-center self-stretch max-[620px]:justify-center">
      <div className="max-[620px]:[--photo-width:clamp(130px,min(43vw,21svh),206px)] max-[620px]:grid max-[620px]:w-full max-[620px]:max-w-[28rem] max-[620px]:justify-items-center max-[620px]:text-center max-[620px]:pt-[calc(var(--photo-width)*0.55)]">
        <div className="grid grid-cols-[auto_auto] items-center justify-start gap-x-[clamp(22px,4vw,68px)] gap-y-[clamp(12px,1.8dvh,20px)] max-[620px]:contents">
          <div className="col-start-1 row-start-1 self-end max-[620px]:col-auto max-[620px]:row-auto max-[620px]:mt-[clamp(22px,3.8svh,42px)]">
            <span className="eyebrow">Porto, Portugal</span>
            <h1 className="mt-[0.16em] text-[min(7.85vw,12.5dvh)]/[0.98] tracking-[-0.042em] max-[620px]:text-[min(14vw,4.375rem)] max-[620px]:tracking-[-0.055em]">
              <span id="given-name">Rodrigo</span>{' '}
              <span
                id="family-name"
                className="block text-primary max-[620px]:inline"
              >
                Teixeira
              </span>
            </h1>
          </div>
          <div className="col-start-1 row-start-2 self-start max-[620px]:col-auto max-[620px]:row-auto max-[620px]:order-2 max-[620px]:my-[clamp(8px,2svh,22px)]">
            <ContactLinks
              className="max-[620px]:justify-center max-[620px]:gap-x-[min(5vw,24px)]"
              linkClassName="font-mono text-label max-[620px]:min-h-11 max-[620px]:gap-[0.35em] max-[620px]:text-[clamp(0.75rem,3.6vw,0.9375rem)] max-[620px]:[&_svg]:w-[15px]"
            />
          </div>
          <DraggablePortrait
            mascot={mascot}
            winter={winter}
            className="col-start-2 row-span-2 max-[620px]:col-start-1 max-[620px]:row-start-1 max-[620px]:row-end-2"
          />
        </div>
        <p className="mt-[clamp(16px,2.5dvh,26px)] mb-[clamp(10px,1.5dvh,16px)] text-[1.07em]/[1.5] max-[620px]:order-1 max-[620px]:mt-4 max-[620px]:mb-0 max-[620px]:max-w-[36ch] max-[620px]:text-[clamp(0.875rem,3.5vw,0.9375rem)] max-[620px]:text-balance [@media(max-height:500px)]:mt-2.5 [@media(max-height:500px)]:mb-1.5 [@media(max-height:500px)]:text-[0.95em]">
          Third-year Informatics and Computing Engineering student @ FEUP
          <span className="block text-balance">
            Member of the Technology Department @{' '}
            <a href="https://www.junifeup.pt/">JuniFEUP</a>
          </span>
        </p>
        <div className="flex items-end justify-start gap-[clamp(14px,2.2vw,28px)] max-[620px]:contents">
          <div className="flex flex-col items-start gap-[clamp(14px,2.2dvh,22px)] max-[620px]:order-3 max-[620px]:w-full max-[620px]:max-w-80 max-[620px]:flex-col-reverse max-[620px]:items-center max-[620px]:gap-3 max-[620px]:[&_p_a]:py-3">
            <CvLinks />
            <a
              href="#projects"
              className="push-button max-[620px]:w-full max-[620px]:justify-center max-[620px]:text-base"
            >
              All projects →
            </a>
          </div>
          <div className="relative mb-[calc(var(--player-size)*-0.06)] aspect-square w-[var(--player-size)] flex-none [--player-size:min(7.8vw,11.8dvh)] max-[620px]:col-start-1 max-[620px]:row-start-1 max-[620px]:mr-[calc(var(--player-size)*0.2)] max-[620px]:self-end max-[620px]:translate-x-[calc(var(--photo-width)*0.77)] max-[620px]:[--player-size:min(24vw,11svh)]">
            <PortfolioMascot mascot={mascot} football={football} />
            <span
              ref={football}
              className="pointer-events-none absolute bottom-[8%] left-[11%] z-[6] w-[19%]"
              aria-hidden="true"
            >
              <img src={ball} alt="" className="block w-full" />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
