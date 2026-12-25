export function SectionTitle({
  id,
  title,
  aside,
}: {
  id: string
  title: string
  aside?: string
}) {
  return (
    <div className="mb-5 flex items-center gap-3 min-[681px]:gap-5 [@media(max-height:740px)]:mb-[1.7dvh] [@media(max-height:620px)]:mb-[1dvh]">
      <h2
        id={id}
        className="text-[clamp(1.5rem,3vw,2.375rem)] tracking-[-0.04em]"
      >
        {title}
      </h2>
      <span className="h-px flex-1 bg-line" />
      {aside && (
        <span className="font-mono text-label whitespace-nowrap text-muted-foreground">
          {aside}
        </span>
      )}
    </div>
  )
}
