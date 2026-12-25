import { SectionTitle } from '../components/SectionTitle'
import { experience } from '../data/portfolio'

const timelineListClass =
  'list-none p-0 [@media(max-height:500px)_and_(min-width:620px)]:grid [@media(max-height:500px)_and_(min-width:620px)]:grid-cols-2 [@media(max-height:500px)_and_(min-width:620px)]:gap-x-[4vw] [@media(max-height:500px)_and_(min-width:620px)]:gap-y-[2dvh]'

const timelineItemClass =
  'timeline-entry flex flex-col justify-between gap-1 pb-[2dvh] pl-5 last:pb-0 min-[501px]:flex-row min-[501px]:gap-4 max-[620px]:pb-[0.8rem] [@media(max-height:740px)]:pb-[1.5dvh] [@media(max-height:500px)_and_(min-width:620px)]:flex-col [@media(max-height:500px)_and_(min-width:620px)]:justify-start [@media(max-height:500px)_and_(min-width:620px)]:gap-[0.25em] [@media(max-height:500px)_and_(min-width:620px)]:pl-[1em] [@media(max-height:500px)_and_(min-width:620px)]:before:hidden'

const bodyTextClass =
  'leading-[1.45] [@media(max-height:740px)]:text-[0.8125rem]/[1.32] [@media(max-height:620px)]:text-xs/[1.27]'

export function Experience() {
  return (
    <section className="m-0" aria-labelledby="work">
      <SectionTitle id="work" title="Work Experience" />
      <ol className={timelineListClass}>
        {experience.map((item) => (
          <li className={timelineItemClass} key={item.id}>
            <div>
              <h3 className="mb-[0.4em] experience-heading">{item.role}</h3>
              <ul className="my-[0.55em] flex list-none flex-wrap gap-x-4 gap-y-1 p-0 [@media(max-height:740px)]:my-[0.25em] [@media(max-height:620px)]:gap-y-[0.3em]">
                {item.organizations.map(({ name, logo }) => (
                  <li
                    key={name}
                    className={`flex items-center gap-2 text-muted-foreground ${bodyTextClass}`}
                  >
                    {logo && (
                      <img
                        className="organization-logo"
                        src={logo}
                        alt=""
                        loading="lazy"
                      />
                    )}
                    {name}
                  </li>
                ))}
              </ul>
              {item.context && (
                <small className={`font-mono text-ink ${bodyTextClass}`}>
                  {item.context}
                </small>
              )}
              {item.responsibilities && (
                <p
                  className={`mt-[0.55em] max-w-prose [@media(max-height:740px)]:my-[0.25em] ${bodyTextClass}`}
                >
                  {item.responsibilities}
                </p>
              )}
            </div>
            <span className="pt-0.5 font-mono text-label whitespace-nowrap text-muted-foreground [@media(max-height:500px)_and_(min-width:620px)]:pt-[0.2em]">
              {item.siteDates}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
