import { useEffect, useRef, useState } from 'react'
import { CvLinks } from './components/CvLinks'
import { PageShell } from './components/PageShell'
import { About } from './sections/About'
import { Projects } from './sections/Projects'
import { Experience } from './sections/Experience'
import { Education } from './sections/Education'
import { AwardsAndCertifications } from './sections/AwardsAndCertifications'
import { ContributionActivity } from './sections/ContributionActivity'

const experienceSections = ['experience', 'education', 'awards', 'activity']

const currentSection = () => location.hash.slice(1)

export default function App() {
  const [section, setSection] = useState(currentSection)
  const main = useRef<HTMLElement>(null)
  const page = experienceSections.includes(section)
    ? 'experience'
    : section === 'projects'
      ? 'projects'
      : 'home'

  useEffect(() => {
    const navigate = () => {
      setSection(currentSection())
      main.current?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    if (page === 'experience' && section !== 'experience') {
      document.getElementById(section)?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [page, section])

  return (
    <PageShell page={page}>
      {({ winter }) => (
        <main
          id="content"
          ref={main}
          tabIndex={-1}
          className="grid min-w-0 items-center outline-none motion-safe:[&>*]:animate-reveal"
        >
          {page === 'experience' ? (
            <div className="mx-auto grid w-[min(100%,60rem)] min-w-0 gap-10 py-5 text-[clamp(0.875rem,1.1vw,1rem)] [--label-size:0.875rem] max-[620px]:gap-8">
              <h1 className="sr-only">Experience</h1>
              <CvLinks large />
              <Experience />
              <Education />
              <AwardsAndCertifications />
              <ContributionActivity />
            </div>
          ) : page === 'projects' ? (
            <Projects />
          ) : (
            <About winter={winter} />
          )}
        </main>
      )}
    </PageShell>
  )
}
