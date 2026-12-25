import { SectionTitle } from '../components/SectionTitle'
import { education } from '../data/portfolio'

const timelineListClass =
  'list-none p-0 [@media(max-height:500px)_and_(min-width:620px)]:grid [@media(max-height:500px)_and_(min-width:620px)]:grid-cols-2 [@media(max-height:500px)_and_(min-width:620px)]:gap-x-[4vw] [@media(max-height:500px)_and_(min-width:620px)]:gap-y-[2dvh]'

const timelineItemClass =
  'timeline-entry flex flex-col justify-between gap-1 pb-[2dvh] pl-5 last:pb-0 min-[501px]:flex-row min-[501px]:gap-4 max-[620px]:pb-[0.8rem] [@media(max-height:740px)]:pb-[1.5dvh] [@media(max-height:500px)_and_(min-width:620px)]:flex-col [@media(max-height:500px)_and_(min-width:620px)]:justify-start [@media(max-height:500px)_and_(min-width:620px)]:gap-[0.25em] [@media(max-height:500px)_and_(min-width:620px)]:pl-[1em] [@media(max-height:500px)_and_(min-width:620px)]:before:hidden'

export function Education() {
  return (
    <section className="m-0" aria-labelledby="education">
      <SectionTitle id="education" title="Education" />
      <ol className={timelineListClass}>
        {education.map(
          ({
            school,
            logo,
            qualification,
            dates,
            expectedGraduation,
            average,
          }) => (
            <li
              key={`${school}-${qualification}-${dates}`}
              className={timelineItemClass}
            >
              <div>
                <h3 className="mb-[0.4em] flex items-center gap-2 experience-heading">
                  {logo && (
                    <img
                      className="organization-logo"
                      src={logo}
                      alt=""
                      loading="lazy"
                    />
                  )}
                  {school}
                </h3>
                <p className="mt-[0.55em] leading-[1.45] text-muted-foreground [@media(max-height:740px)]:my-[0.25em] [@media(max-height:740px)]:text-[0.8125rem]/[1.32] [@media(max-height:620px)]:text-xs/[1.27]">
                  {qualification}
                  {average && <> · Average {average}</>}
                  {expectedGraduation && <> · Expected {expectedGraduation}</>}
                </p>
              </div>
              <span className="pt-0.5 font-mono text-label whitespace-nowrap text-muted-foreground [@media(max-height:500px)_and_(min-width:620px)]:pt-[0.2em]">
                {dates}
              </span>
            </li>
          ),
        )}
      </ol>
    </section>
  )
}
