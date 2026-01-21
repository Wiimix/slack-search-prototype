import { Skeleton } from '@/components/ui/skeleton'
import type { CategoryKey, MessageResult } from './mockData'
import { MessageResultRow } from './MessageResultRow'

export function ResultsList(props: {
  selectedCategory: CategoryKey
  results: MessageResult[]
  isLoading: boolean
}) {
  const { selectedCategory, results, isLoading } = props

  return (
    <div className="mt-3 rounded-xl border border-slate-200 bg-white">
      {isLoading ? (
        <div className="divide-y divide-slate-200">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div key={idx} className="flex items-start gap-3 p-4">
              <Skeleton className="h-9 w-9 rounded-full" />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-3 w-11/12" />
                <Skeleton className="h-3 w-8/12" />
              </div>
            </div>
          ))}
        </div>
      ) : results.length === 0 ? (
        <EmptyState selectedCategory={selectedCategory} />
      ) : (
        <div className="divide-y divide-slate-200">
          {results.map((r) => (
            <MessageResultRow key={r.id} result={r} />
          ))}
        </div>
      )}
    </div>
  )
}

function EmptyState({ selectedCategory }: { selectedCategory: CategoryKey }) {
  const isMessages = selectedCategory === 'messages'
  return (
    <div className="p-8 text-center">
      <div className="text-sm font-semibold text-slate-900">
        {isMessages ? 'No messages found' : 'No results for this category yet'}
      </div>
      <div className="mt-1 text-sm text-slate-600">
        {isMessages
          ? 'Try adjusting your query or filters.'
          : 'This demo focuses on the Messages experience from the screenshot.'}
      </div>
    </div>
  )
}

