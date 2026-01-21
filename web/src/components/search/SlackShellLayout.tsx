import type { ReactNode } from 'react'

import { LeftRailNav } from './LeftRailNav'

export function SlackShellLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-slate-100">
      <div className="flex min-h-screen w-full">
        <aside className="w-[88px] shrink-0 bg-[#4a154b] text-white">
          <LeftRailNav />
        </aside>

        <main className="min-w-0 flex-1">{children}</main>

        {/* Optional right gutter for spacious desktop feel */}
        <div className="hidden w-[40px] shrink-0 xl:block" aria-hidden="true" />
      </div>
    </div>
  )
}

