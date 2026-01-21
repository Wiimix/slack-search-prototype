import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import type { MessageResult } from './mockData'

function initials(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2)
  return parts.map((p) => p[0]?.toUpperCase()).join('')
}

export function MessageResultRow({ result }: { result: MessageResult }) {
  return (
    <article
      className={cn(
        'group flex items-start gap-3 p-4 transition-colors',
        'hover:bg-slate-50 focus-within:bg-slate-50',
      )}
      tabIndex={0}
      aria-label={`Message from ${result.senderName}`}
    >
      <Avatar className="mt-0.5 h-9 w-9">
        {result.senderAvatarUrl ? (
          <AvatarImage src={result.senderAvatarUrl} alt={result.senderName} />
        ) : null}
        <AvatarFallback>{initials(result.senderName)}</AvatarFallback>
      </Avatar>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="truncate text-sm font-semibold text-slate-900">
                {result.senderName}
              </span>
              <span className="text-sm text-slate-500">{result.channel}</span>
              {result.contextLabel ? (
                <span className="text-xs text-slate-500">{result.contextLabel}</span>
              ) : null}
            </div>
          </div>
          <div className="shrink-0 text-xs text-slate-500">{result.timestamp}</div>
        </div>
        <p
          className="mt-1 text-sm leading-relaxed text-slate-800"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {result.snippet}
        </p>
      </div>
    </article>
  )
}

