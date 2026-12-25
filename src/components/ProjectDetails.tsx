import type { Project } from '../data/portfolio'
import { technologyIcons } from '../data/technologies'
import { ProjectMedia } from './ProjectMedia'
import { Icon } from './Icon'

export function ProjectDetails({ project }: { project: Project }) {
  const {
    date,
    month,
    ongoing,
    course,
    title,
    summary,
    contributions,
    technologies,
    url,
    playUrl,
    youtubeId,
  } = project

  return (
    <article
      className="min-w-0 py-5 motion-safe:animate-reveal min-[801px]:grid min-[801px]:min-h-[var(--panel-height)] min-[801px]:content-center min-[801px]:grid-cols-[minmax(0,1fr)] min-[801px]:py-0"
      id={'details-' + project.id}
      aria-label={title}
    >
      <h2 className="text-[clamp(1.75rem,3.3vw,3rem)] tracking-[-0.04em]">
        {title}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        <time dateTime={month}>{date}</time>
        {ongoing && ' – now'}
        {course && (
          <>
            {' '}
            · {course.name} · FEUP · {course.academicYear}
          </>
        )}
      </p>
      <p className="mt-3">{summary}</p>
      <h3 className="eyebrow mt-5">Highlights</h3>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[0.94em] marker:text-primary">
        {contributions.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <ProjectMedia project={project} />
      <TechnologyList technologies={technologies} />
      {(url || playUrl || youtubeId) && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {url && (
            <a href={url} className="action-pill text-label">
              <Icon name="github" size={15} />
              View repository
              <span className="sr-only"> for {project.title}</span>
            </a>
          )}
          {playUrl && (
            <a className="action-pill text-label" href={playUrl}>
              Play {project.title}
            </a>
          )}
          {youtubeId && (
            <a
              className="action-pill text-label"
              href={`https://www.youtube.com/watch?v=${youtubeId}`}
            >
              Watch on YouTube
            </a>
          )}
        </div>
      )}
    </article>
  )
}

function TechnologyList({ technologies }: Pick<Project, 'technologies'>) {
  return (
    <ul
      aria-label="Technologies"
      className="mt-5 flex list-none flex-wrap gap-x-4 gap-y-2 p-0"
    >
      {technologies.map((tech) => (
        <li
          key={tech}
          className="flex items-center gap-1.5 whitespace-nowrap text-sm"
        >
          <img
            className="size-5 rounded-sm bg-white object-contain p-0.5"
            src={technologyIcons[tech]}
            alt=""
            loading="lazy"
          />
          {tech}
        </li>
      ))}
    </ul>
  )
}
