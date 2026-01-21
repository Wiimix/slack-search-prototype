import * as React from 'react'
import { ChevronDown, Filter } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'
import type { CategoryKey, SearchFilters, SortKey } from './mockData'

const inOptions: Array<SearchFilters['in']> = ['all', '#proj-beta', '#feedback-Beta']
const fromOptions: Array<SearchFilters['from']> = ['all', 'Lisa Zhang', 'Harry Boone', 'Jagdeep Das', 'Lisa Dawson']

export function ResultsToolbar(props: {
  selectedCategory: CategoryKey
  filters: SearchFilters
  onChangeFilters: (next: SearchFilters) => void
  sort: SortKey
  onChangeSort: (next: SortKey) => void
}) {
  const { selectedCategory, filters, onChangeFilters, sort, onChangeSort } = props

  const isDisabled = selectedCategory !== 'messages'

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
      <label className={cn('inline-flex items-center gap-2 text-sm', isDisabled && 'opacity-60')}>
        <span className="text-slate-600">In</span>
        <select
          className="h-9 rounded-md border border-slate-200 bg-white px-2 text-sm text-slate-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          value={filters.in}
          onChange={(e) =>
            onChangeFilters({ ...filters, in: e.target.value as SearchFilters['in'] })
          }
          disabled={isDisabled}
          aria-label="Filter: In"
        >
          {inOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt === 'all' ? 'All channels' : opt}
            </option>
          ))}
        </select>
      </label>

      <label className={cn('inline-flex items-center gap-2 text-sm', isDisabled && 'opacity-60')}>
        <span className="text-slate-600">From</span>
        <select
          className="h-9 rounded-md border border-slate-200 bg-white px-2 text-sm text-slate-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          value={filters.from}
          onChange={(e) =>
            onChangeFilters({ ...filters, from: e.target.value as SearchFilters['from'] })
          }
          disabled={isDisabled}
          aria-label="Filter: From"
        >
          {fromOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt === 'all' ? 'Anyone' : opt}
            </option>
          ))}
        </select>
      </label>

      <div className={cn('ml-1 flex items-center', isDisabled && 'opacity-60')}>
        <Checkbox
          checked={filters.onlyMyChannels}
          onChange={(e) => onChangeFilters({ ...filters, onlyMyChannels: e.target.checked })}
          label="Only my channels"
          aria-label="Only my channels"
          disabled={isDisabled}
        />
      </div>

      <FiltersPopover
        disabled={isDisabled}
        filters={filters}
        onChangeFilters={onChangeFilters}
      />

      <div className="ml-auto flex items-center gap-2">
        <label className={cn('inline-flex items-center gap-2 text-sm', isDisabled && 'opacity-60')}>
          <span className="text-slate-600">Sort</span>
          <select
            className="h-9 rounded-md border border-slate-200 bg-white px-2 text-sm text-slate-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            value={sort}
            onChange={(e) => onChangeSort(e.target.value as SortKey)}
            disabled={isDisabled}
            aria-label="Sort results"
          >
            <option value="mostRelevant">Most relevant</option>
            <option value="newest">Newest</option>
          </select>
        </label>
      </div>
    </div>
  )
}

function FiltersPopover(props: {
  disabled: boolean
  filters: SearchFilters
  onChangeFilters: (next: SearchFilters) => void
}) {
  const { disabled, filters, onChangeFilters } = props
  const [open, setOpen] = React.useState(false)
  const panelRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    if (!open) return
    const onDocMouseDown = (e: MouseEvent) => {
      if (!panelRef.current) return
      if (!(e.target instanceof Node)) return
      if (!panelRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDocMouseDown)
    return () => document.removeEventListener('mousedown', onDocMouseDown)
  }, [open])

  return (
    <div className="relative">
      <Button
        variant="outline"
        className={cn('gap-2', disabled && 'opacity-60')}
        onClick={() => setOpen((v) => !v)}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <Filter className="h-4 w-4" aria-hidden="true" />
        Filters
        <ChevronDown className="h-4 w-4 text-slate-500" aria-hidden="true" />
      </Button>

      {open ? (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Additional filters"
          className="absolute left-0 top-[calc(100%+8px)] z-20 w-64 rounded-xl border border-slate-200 bg-white p-3 shadow-lg"
        >
          <div className="space-y-2">
            <Checkbox
              checked={filters.includeThreads}
              onChange={(e) => onChangeFilters({ ...filters, includeThreads: e.target.checked })}
              label="Include threads"
            />
            <Checkbox
              checked={filters.hasLink}
              onChange={(e) => onChangeFilters({ ...filters, hasLink: e.target.checked })}
              label="Has link"
            />
            <Checkbox
              checked={filters.hasFile}
              onChange={(e) => onChangeFilters({ ...filters, hasFile: e.target.checked })}
              label="Has file"
            />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                onChangeFilters({
                  ...filters,
                  includeThreads: true,
                  hasLink: false,
                  hasFile: false,
                })
              }
            >
              Reset
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setOpen(false)}>
              Done
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

