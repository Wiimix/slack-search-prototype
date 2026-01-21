import { ArrowLeft, ArrowRight, CircleHelp, Search } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function SearchHeader(props: {
  queryText: string
  onChangeQueryText: (next: string) => void
  onSubmitSearch: () => void
}) {
  const { queryText, onChangeQueryText, onSubmitSearch } = props

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="flex items-center gap-2 px-4 py-3">
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Back"
            title="Back"
            className="text-slate-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Forward"
            title="Forward"
            className="text-slate-700"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <form
          className="relative min-w-0 flex-1"
          onSubmit={(e) => {
            e.preventDefault()
            onSubmitSearch()
          }}
        >
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <Input
            value={queryText}
            onChange={(e) => onChangeQueryText(e.target.value)}
            placeholder="Search"
            aria-label="Search"
            className="h-10 pl-9 pr-3"
          />
        </form>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Help"
            title="Help"
            className="text-slate-700"
          >
            <CircleHelp className="h-4 w-4" aria-hidden="true" />
          </Button>
          <div
            className="ml-1 h-9 w-9 rounded-full bg-slate-200"
            aria-label="Profile"
            title="Profile"
            role="img"
          />
        </div>
      </div>
    </header>
  )
}

