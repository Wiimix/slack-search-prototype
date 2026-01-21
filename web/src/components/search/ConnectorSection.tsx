import type { ComponentType } from 'react'
import { Github, Mail, SquareDashedKanban } from 'lucide-react'

import { cn } from '@/lib/utils'
import type { Category, CategoryKey } from './mockData'
import { CountViz, type ViewMode } from './CountViz'

const connectorIconByKey: Partial<Record<CategoryKey, ComponentType<{ className?: string }>>> = {
  googleDrive: SquareDashedKanban,
  github: Github,
  gmail: Mail,
  outlook: Mail,
}

export function ConnectorSection(props: {
  categories: Category[]
  selectedCategory: CategoryKey
  onSelectCategory: (key: CategoryKey) => void
  viewMode: ViewMode
  maxCountAll: number
}) {
  const { categories, selectedCategory, onSelectCategory, viewMode, maxCountAll } = props

  return (
    <div>
      <div className="px-2 pb-2 pt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Connectors
      </div>
      <div className="space-y-0.5 px-0.5">
        {categories.map((cat, idx) => {
          const isActive = cat.key === selectedCategory
          const Icon = connectorIconByKey[cat.key] ?? SquareDashedKanban
          const percent = (cat.count / Math.max(1, maxCountAll)) * 100
          return (
            <button
              key={cat.key}
              type="button"
              className={cn(
                'group relative flex w-full items-center justify-between gap-3 rounded-lg px-2 py-2 text-left text-sm',
                isActive ? 'bg-indigo-50 text-indigo-950' : 'text-slate-800 hover:bg-slate-50',
              )}
              onClick={() => onSelectCategory(cat.key)}
              aria-current={isActive ? 'page' : undefined}
            >
              {isActive ? (
                <span
                  className="absolute left-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r bg-indigo-600"
                  aria-hidden="true"
                />
              ) : null}
              <span className="flex min-w-0 items-center gap-2 pl-1">
                <Icon className={cn('h-4 w-4', isActive ? 'text-indigo-700' : 'text-slate-500')} />
                <span className="truncate font-medium">{cat.label}</span>
              </span>
              <CountViz
                id={cat.key}
                count={cat.count}
                percent={percent}
                viewMode={viewMode}
                staggerIndex={idx}
                pillClassName={cn(
                  isActive ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-100 text-slate-700',
                )}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

