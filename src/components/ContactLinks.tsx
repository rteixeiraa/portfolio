import { profile } from '../data/portfolio'
import { Icon } from './Icon'

export function ContactLinks({
  showDetails = false,
  showPortfolio = false,
  className = '',
  linkClassName = 'text-sm',
}: {
  showDetails?: boolean
  showPortfolio?: boolean
  className?: string
  linkClassName?: string
}) {
  const itemClass = `flex items-center gap-1.5 no-underline hover:underline ${linkClassName}`
  return (
    <div className={`flex flex-wrap gap-x-5 gap-y-3 ${className}`}>
      <a className={itemClass} href={`mailto:${profile.email}`}>
        <Icon name="mail" />
        {showDetails ? profile.email : 'Email'}
      </a>
      <a className={itemClass} href={profile.github}>
        <Icon name="github" />
        {showDetails ? profile.github.split('/').at(-1) : 'GitHub'}
      </a>
      <a className={itemClass} href={profile.linkedin}>
        <Icon name="linkedin" />
        {showDetails ? profile.linkedin.split('/').at(-1) : 'LinkedIn'}
      </a>
      {showPortfolio && (
        <a className={itemClass} href={profile.website}>
          <Icon name="globe" />
          {showDetails
            ? profile.website.replace(/^https?:\/\/|\/$/g, '')
            : 'Portfolio'}
        </a>
      )}
    </div>
  )
}
