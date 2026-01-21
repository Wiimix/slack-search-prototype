import * as React from 'react'
import type { ComponentType } from 'react'
import { FileText, Grid2X2, MessageCircle, Search, UserRound, Users } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import type { Category, CategoryKey } from './mockData'
import { ConnectorSection } from './ConnectorSection'
import { CountViz, type ViewMode } from './CountViz'

const slackIconByKey: Partial<Record<CategoryKey, ComponentType<{ className?: string }>>> = {
  messages: MessageCircle,
  files: FileText,
  canvases: Grid2X2,
  people: UserRound,
  channels: Users,
}

export function CategorySidebar(props: {
  categories: Category[]
  selectedCategory: CategoryKey
  onSelectCategory: (key: CategoryKey) => void
}) {
  const { categories, selectedCategory, onSelectCategory } = props

  const slackCategories = categories.filter((c) => c.group === 'slack')
  const connectorCategories = categories.filter((c) => c.group === 'connectors')
  const maxCountAll = Math.max(1, ...categories.map((c) => c.count))

  const [viewMode, setViewMode] = React.useState<ViewMode>('numbers')

  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-2">
      <div className="flex items-center justify-between gap-2 px-2 pb-2 pt-1">
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Results</div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-slate-600 hover:text-slate-900"
          aria-label="Results options"
          title="Results options"
          aria-pressed={viewMode === 'chart'}
          onClick={() => {
            setViewMode((v) => (v === 'numbers' ? 'chart' : 'numbers'))
          }}
        >
          <span className="text-lg leading-none" aria-hidden="true">
            •
          </span>
        </Button>
      </div>

      <div className="space-y-0.5">
        {slackCategories.map((cat, idx) => {
          const isActive = cat.key === selectedCategory
          const Icon = slackIconByKey[cat.key] ?? Search
          const percent = (cat.count / maxCountAll) * 100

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

      <div className="px-2 py-2">
        <Separator />
      </div>

      <ConnectorSection
        categories={connectorCategories}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
        viewMode={viewMode}
        maxCountAll={maxCountAll}
      />

      <div className="px-2 pt-2">
        <Button variant="secondary" className="w-full justify-start">
          Manage
        </Button>
      </div>
    </aside>
  )
}

