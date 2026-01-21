import * as React from 'react'
import { Sparkles } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import type { AIAnswer } from './mockData'

export function AIAnswerCard(props: {
  answer: AIAnswer
  expanded: boolean
  onToggleExpanded: () => void
  isLoading: boolean
}) {
  const { answer, expanded, onToggleExpanded, isLoading } = props
  const [highlightId, setHighlightId] = React.useState<number | null>(null)
  const sourceRefs = React.useRef(new Map<number, HTMLDivElement | null>())

  const scrollToCitation = (id: number) => {
    const el = sourceRefs.current.get(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      setHighlightId(id)
      window.setTimeout(() => setHighlightId((v) => (v === id ? null : v)), 1400)
    }
  }

  const onCitationPillClick = (id: number) => {
    if (!expanded) {
      onToggleExpanded()
      window.setTimeout(() => scrollToCitation(id), 220)
      return
    }
    scrollToCitation(id)
  }

  return (
    <section className="px-4 pt-4">
      <div className="rounded-xl border border-indigo-200/70 bg-indigo-50/40 p-4 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-indigo-900">✨ AI answer</div>
              <div className="text-xs text-slate-600">Generated from your workspace sources</div>
            </div>
          </div>

          <Button
            variant="link"
            className="h-auto px-0 text-sm"
            onClick={onToggleExpanded}
            aria-expanded={expanded}
          >
            {expanded ? 'Show less' : 'Read more'}
          </Button>
        </div>

        <div className="mt-3 space-y-3">
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-10/12" />
              <Skeleton className="h-4 w-8/12" />
            </div>
          ) : (
            <>
              <p className="text-sm leading-relaxed text-slate-900">
                {answer.summary}{' '}
                {answer.citations.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onCitationPillClick(c.id)}
                    className="inline-flex align-baseline"
                    aria-label={`Citation ${c.id}`}
                    title={`${c.title} (${c.source})`}
                  >
                    <Badge variant="pill" className="ml-1 cursor-pointer">
                      {c.id}
                    </Badge>
                  </button>
                ))}
                .
              </p>
              <ol className="ml-5 list-decimal space-y-1 text-sm text-slate-900">
                {answer.bullets.slice(0, 2).map((b) => (
                  <li key={b} className="leading-relaxed">
                    {b}
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>

        <div
          className={cn(
            'overflow-hidden transition-[max-height,opacity] duration-300 ease-out',
            expanded ? 'mt-4 max-h-[560px] opacity-100' : 'max-h-0 opacity-0',
          )}
          aria-hidden={!expanded}
        >
          <div className="space-y-3 border-t border-indigo-200/60 pt-4">
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-10/12" />
                <Skeleton className="h-4 w-9/12" />
                <Skeleton className="h-4 w-7/12" />
              </div>
            ) : (
              <>
                <div className="text-sm text-slate-800">
                  <p className="leading-relaxed">
                    In practice, “project beta” focuses on making search feel more conversational while
                    still grounded in traditional ranked results. The goal is to help users refine
                    intent across turns and surface the most actionable context quickly.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Sources
                  </div>
                  <div className="space-y-2">
                    {answer.citations.map((c) => (
                      <div
                        key={c.id}
                        ref={(node) => {
                          sourceRefs.current.set(c.id, node)
                        }}
                        className={cn(
                          'rounded-lg border bg-white p-3 text-sm',
                          highlightId === c.id
                            ? 'border-indigo-300 ring-2 ring-indigo-200'
                            : 'border-slate-200',
                        )}
                      >
                        <div className="flex items-start gap-2">
                          <Badge variant="pill" className="mt-0.5">
                            {c.id}
                          </Badge>
                          <div className="min-w-0">
                            <div className="truncate font-semibold text-slate-900">{c.title}</div>
                            <div className="text-xs text-slate-600">{c.source}</div>
                          </div>
                        </div>
                        <div className="mt-2 text-sm text-slate-700">{c.excerpt}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

