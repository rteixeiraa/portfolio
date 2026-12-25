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
    <section className="relative flex items-center self-stretch max-[620px]:items-start max-[620px]:pt-[5dvh] [@media(max-height:500px)]:pt-0">
      <div className="max-[620px]:w-full">
        <div className="grid grid-cols-[auto_auto] items-center justify-start gap-x-[clamp(22px,4vw,68px)] gap-y-[clamp(12px,1.8dvh,20px)] max-[620px]:justify-between max-[620px]:gap-x-[6vw] max-[620px]:gap-y-3.5">
          <div className="col-start-1 row-start-1 self-end max-[620px]:self-center">
            <span className="eyebrow">Porto, Portugal</span>
            <h1 className="mt-[0.16em] text-[min(7.85vw,12.5dvh)]/[0.98] tracking-[-0.042em] max-[620px]:text-[min(12.4vw,9.5dvh)]">
              <span id="given-name">Rodrigo</span>{' '}
              <span id="family-name" className="block text-primary">
                Teixeira
              </span>
            </h1>
          </div>
          <div className="col-start-1 row-start-2 self-start max-[620px]:col-span-full">
            <ContactLinks
              className="max-[620px]:gap-[0.75em]"
              linkClassName="font-mono text-label max-[620px]:gap-[0.35em] max-[620px]:text-[clamp(0.75rem,3.6vw,0.9375rem)] max-[620px]:[&_svg]:w-[15px]"
            />
          </div>
          <DraggablePortrait
            mascot={mascot}
            winter={winter}
            className="col-start-2 row-span-2 max-[620px]:row-span-1"
          />
        </div>
        <p className="mt-[clamp(16px,2.5dvh,26px)] mb-[clamp(10px,1.5dvh,16px)] text-[1.07em]/[1.5] max-[620px]:max-w-[38ch] max-[620px]:text-[1em] max-[620px]:text-pretty [@media(max-height:500px)]:mt-2.5 [@media(max-height:500px)]:mb-1.5 [@media(max-height:500px)]:text-[0.95em]">
          3rd Year Informatics and Computing Engineer Student @ FEUP
          <br />
          Member of the Technology Department @{' '}
          <a href="https://www.junifeup.pt/">JuniFEUP</a>
        </p>
        <div className="flex items-end justify-between gap-[clamp(16px,3vw,40px)]">
          <div className="flex flex-col items-start gap-[clamp(14px,2.2dvh,22px)]">
            <CvLinks />
            <a href="#projects" className="push-button">
              All projects →
            </a>
          </div>
          <div className="relative mr-[calc(var(--player-size)*0.2)] mb-[calc(var(--player-size)*-0.06)] aspect-square w-[var(--player-size)] flex-none [--player-size:min(9.5vw,14.5dvh)] max-[620px]:[--player-size:min(21vw,13dvh)]">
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
