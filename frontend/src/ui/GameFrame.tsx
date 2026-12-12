import type { ReactNode } from 'react'

interface GameFrameProps {
  eyebrow?: string
  title?: string
  actions?: ReactNode
  children: ReactNode
}

export function GameFrame({ eyebrow, title, actions, children }: GameFrameProps) {
  return (
    <div className="scene fixed inset-0 flex p-3 sm:p-6">
      <div className="frame flex min-w-0 flex-1 flex-col overflow-hidden">
        {(title || actions) && (
          <header className="frame-hud flex shrink-0 items-center justify-between gap-4 px-5 py-3 sm:px-7">
            <div className="flex min-w-0 items-center gap-4">
              <span aria-hidden="true" className="emblem shrink-0">
                BS
              </span>
              <div className="min-w-0">
                {eyebrow && <p className="truncate text-[0.7rem] tracking-[0.35em] text-[#b9b9c2] uppercase">{eyebrow}</p>}
                {title && <h2 className="font-display truncate text-xl text-cream sm:text-2xl">{title}</h2>}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">{actions}</div>
          </header>
        )}
        <div className="frame-body relative flex min-h-0 flex-1 flex-col overflow-y-auto">{children}</div>
      </div>
    </div>
  )
}
