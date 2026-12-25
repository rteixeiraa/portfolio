import { useState } from 'react'
import { Icon } from '../components/Icon'
import { ProjectDetails } from '../components/ProjectDetails'
import { projects } from '../data/portfolio'
import openFloatLogo from '../assets/openfloat.webp'
import clutchLogo from '../assets/clutch.webp'

const projectLogos: Record<string, string> = {
  openfloat: openFloatLogo,
  clutch: clutchLogo,
}

const homeProjects = projects
  .map(({ homeTitle, homeContributions, ...project }) => ({
    ...project,
    title: homeTitle ?? project.title,
    contributions: homeContributions ?? project.contributions,
  }))
  // For projects in the same month, show the last entry first.
  .reverse()
  .sort((a, b) => b.month.localeCompare(a.month))

export function Projects() {
  const [active, setActive] = useState<string | null>(
    homeProjects[0]?.id ?? null,
  )
  const project = homeProjects.find(({ id }) => id === active)

  return (
    <section
      aria-label="Projects"
      className="grid min-w-0 grid-cols-[minmax(0,1fr)] items-start gap-x-[5vw] self-start py-5 min-[801px]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] [--panel-height:calc(100dvh-2*var(--header-height)-2.5rem)]"
    >
      <h1 className="sr-only">Projects</h1>
      <div className="project-list flex min-w-0 flex-col justify-center min-[801px]:min-h-[var(--panel-height)]">
        {homeProjects.map((item) => {
          const { id, title, ongoing, date, month } = item
          const selected = id === active
          return (
            <button
              key={id}
              type="button"
              className="flex min-h-13 w-full items-center gap-3 border-t border-line px-2 py-2 text-left text-[0.95em] transition-[background-color,opacity] last-of-type:border-b hover:bg-sky-300/25 focus-visible:bg-sky-300/25 aria-expanded:bg-primary/10 aria-expanded:text-primary aria-expanded:hover:bg-sky-300/25 motion-reduce:transition-none max-[400px]:gap-2"
              aria-label={title}
              aria-description={ongoing ? `Ongoing since ${date}` : undefined}
              aria-expanded={selected}
              aria-controls={selected ? 'details-' + id : undefined}
              onClick={() => setActive(selected ? null : id)}
            >
              {projectLogos[id] ? (
                <img
                  alt=""
                  src={projectLogos[id]}
                  className="size-[1.35em] shrink-0 object-contain"
                />
              ) : (
                <Icon
                  name={id}
                  size={20}
                  className="size-[1.35em] shrink-0 text-primary"
                />
              )}
              <span className="mr-auto flex flex-wrap items-center gap-x-2 gap-y-1 leading-tight">
                {title}
                {ongoing && (
                  <span className="rounded-[3px] bg-primary/10 px-1.5 py-0.5 font-mono text-xs text-primary">
                    NOW
                  </span>
                )}
              </span>
              <time
                dateTime={month}
                className="font-mono text-label whitespace-nowrap text-muted-foreground max-[360px]:text-xs"
              >
                {date}
              </time>
              <span aria-hidden="true" className="font-mono text-xl">
                {selected ? '−' : '+'}
              </span>
            </button>
          )
        })}
      </div>
      {project && <ProjectDetails key={project.id} project={project} />}
    </section>
  )
}
