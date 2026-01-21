import {
  Bell,
  Bookmark,
  Home,
  MessageSquare,
  MoreHorizontal,
} from 'lucide-react'
import type { ComponentType } from 'react'

type NavKey = 'home' | 'dms' | 'activity' | 'later' | 'more'

const navItems: Array<{
  key: NavKey
  label: string
  Icon: ComponentType<{ className?: string }>
  badgeCount?: number
}> = [
  { key: 'home', label: 'Home', Icon: Home },
  { key: 'dms', label: 'DMs', Icon: MessageSquare, badgeCount: 1 },
  { key: 'activity', label: 'Activity', Icon: Bell, badgeCount: 1 },
  { key: 'later', label: 'Later', Icon: Bookmark },
  { key: 'more', label: 'More', Icon: MoreHorizontal },
]

export function LeftRailNav() {
  const activeKey: NavKey = 'home'

  return (
    <div className="flex h-full flex-col items-center px-2 py-3">
      <button
        type="button"
        className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        aria-label="Workspace switcher"
        title="Workspace"
      >
        <span className="text-sm font-semibold">A</span>
      </button>

      <nav className="flex w-full flex-col items-center gap-1.5" aria-label="Primary">
        {navItems.map(({ key, label, Icon, badgeCount }) => {
          const isActive = key === activeKey
          return (
            <button
              key={key}
              type="button"
              className={[
                'relative flex w-full flex-col items-center gap-1 rounded-xl px-1 py-2 text-[11px] font-medium leading-none',
                'text-white/85 hover:bg-white/10 hover:text-white',
                isActive ? 'bg-white/12 text-white' : '',
              ].join(' ')}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="relative">
                <Icon className="h-5 w-5" aria-hidden="true" />
                {badgeCount ? (
                  <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-white text-[10px] font-semibold text-[#4a154b]">
                    {badgeCount}
                  </span>
                ) : null}
              </span>
              <span className="select-none">{label}</span>
              {isActive ? (
                <span
                  className="absolute left-0 top-2 h-8 w-1 rounded-r bg-white"
                  aria-hidden="true"
                />
              ) : null}
            </button>
          )
        })}
      </nav>
    </div>
  )
}

