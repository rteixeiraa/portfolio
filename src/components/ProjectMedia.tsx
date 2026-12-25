import { useRef, useState } from 'react'
import type { Project } from '../data/portfolio'
import { ProjectDialog } from './ProjectDialog'
import { ScreenshotGallery } from './ScreenshotGallery'

export function ProjectMedia({ project }: { project: Project }) {
  const { galleries = [], title, videoPoster, youtubeId } = project
  const [index, setIndex] = useState(0)
  const gallery = galleries[index]
  const walkthrough = useRef<HTMLDialogElement>(null)
  const [playing, setPlaying] = useState(false)

  if (!gallery && !youtubeId) return null

  return (
    <div className="min-w-0">
      <div className="media-strip flex items-end gap-2 overflow-x-auto px-1 pt-8 pb-2">
        {youtubeId && (
          <button
            type="button"
            className="media-thumb relative aspect-video"
            aria-label="Play walkthrough"
            onClick={() => {
              setPlaying(true)
              walkthrough.current?.showModal()
            }}
          >
            {videoPoster && (
              <img
                src={videoPoster}
                alt=""
                className="block size-full rounded-[inherit] object-cover"
              />
            )}
            <span
              className="action-pill action-icon absolute top-1/2 left-1/2 -translate-1/2"
              aria-hidden="true"
            >
              ▶
            </span>
          </button>
        )}
        {gallery && (
          <ScreenshotGallery
            key={gallery.title}
            screenshots={gallery.screenshots}
            portrait={gallery.portrait}
          />
        )}
      </div>
      {galleries.length > 1 && (
        <div
          role="group"
          aria-label="Screenshot group"
          className="mt-2 flex flex-wrap gap-x-4 gap-y-1"
        >
          {galleries.map(({ title }, position) => (
            <button
              type="button"
              key={title}
              aria-pressed={position === index}
              onClick={() => setIndex(position)}
              className="border-b-2 border-transparent py-1.5 font-mono text-sm text-muted-foreground transition-colors hover:text-primary aria-pressed:border-primary aria-pressed:text-primary motion-reduce:transition-none"
            >
              {title}
            </button>
          ))}
        </div>
      )}
      {youtubeId && (
        <ProjectDialog
          dialogRef={walkthrough}
          label={`${title} walkthrough`}
          closeLabel="Close walkthrough"
          onClose={() => setPlaying(false)}
        >
          {playing && (
            <iframe
              className="mt-5 aspect-video max-h-[65dvh] w-full border-0"
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
              title={title + ' walkthrough'}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          )}
          <a href={`https://www.youtube.com/watch?v=${youtubeId}`}>
            Watch on YouTube ↗
          </a>
        </ProjectDialog>
      )}
    </div>
  )
}
