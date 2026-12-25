export function CvLinks({ large = false }: { large?: boolean }) {
  return (
    <p
      className={`flex flex-wrap items-baseline gap-[0.75em] font-mono leading-[1.45] ${large ? 'text-[clamp(1rem,1.6vw,1.375rem)]' : 'text-label'}`}
    >
      <span className="-mr-[0.2em]">CV:</span>
      {['compact', 'extended'].map((mode) => (
        <a
          key={mode}
          href={`/RodrigoTeixeira_CV_${mode}.pdf`}
          target="_blank"
          rel="noopener"
          className="underline underline-offset-[0.25em]"
        >
          {mode === 'extended' ? 'Extended' : 'Compact'}
          <span className="sr-only"> CV (opens in a new tab)</span>
        </a>
      ))}
    </p>
  )
}
