import type { ReactNode, RefObject } from 'react'
import { Icon } from './Icon'

export function ProjectDialog({
  dialogRef,
  label,
  closeLabel,
  onClose,
  children,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>
  label: string
  closeLabel: string
  onClose?: () => void
  children: ReactNode
}) {
  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className="fixed inset-0 m-auto max-h-[92dvh] w-[min(94vw,48rem)] border border-line bg-background p-[clamp(18px,3vw,44px)] text-base text-ink shadow-retro-lg backdrop:bg-[#050a18c9]"
    >
      <button
        type="button"
        className="icon-control absolute top-2.5 right-2.5"
        aria-label={closeLabel}
        onClick={() => dialogRef.current?.close()}
      >
        <Icon name="close" />
      </button>
      {children}
    </dialog>
  )
}
