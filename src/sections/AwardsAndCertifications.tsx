import { SectionTitle } from '../components/SectionTitle'
import { academicMeritAwards, awardsAndCertifications } from '../data/portfolio'

const bodyTextClass =
  'leading-[1.45] [@media(max-height:740px)]:text-[0.8125rem]/[1.32] [@media(max-height:620px)]:text-xs/[1.27]'

export function AwardsAndCertifications() {
  return (
    <section className="m-0" aria-labelledby="awards">
      <SectionTitle id="awards" title="Awards & Certifications" />
      <ul className="list-none divide-y divide-line p-0 [@media(max-height:500px)_and_(min-width:620px)]:grid [@media(max-height:500px)_and_(min-width:620px)]:grid-cols-2 [@media(max-height:500px)_and_(min-width:620px)]:gap-x-[4vw] [@media(max-height:500px)_and_(min-width:620px)]:gap-y-[2dvh]">
        {awardsAndCertifications.map(({ title, issuer, logo, dates }) => (
          <li
            key={`${title}-${issuer}-${dates}`}
            className="py-3 first:pt-0 [@media(max-height:740px)]:py-[1.15dvh] [@media(max-height:620px)]:py-[0.76dvh]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="experience-heading">{title}</h3>
              <span className="font-mono text-label text-muted-foreground">
                {dates}
              </span>
            </div>
            <p
              className={`mt-1 flex items-center gap-2 text-muted-foreground ${bodyTextClass}`}
            >
              {logo && (
                <img
                  className="organization-logo"
                  src={logo}
                  alt=""
                  loading="lazy"
                />
              )}
              {issuer}
            </p>
          </li>
        ))}
        <li className="pt-3 [@media(max-height:740px)]:py-[1.15dvh] [@media(max-height:620px)]:py-[0.76dvh]">
          <h3 className="experience-heading">{academicMeritAwards.title}</h3>
          <ul className="mt-1 list-none space-y-1 p-0 text-muted-foreground [@media(max-height:620px)]:mt-[0.25em]">
            {academicMeritAwards.awards.map(({ school, dates }) => (
              <li key={`${school}-${dates}`} className={bodyTextClass}>
                {school} · {dates}
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </section>
  )
}
