import * as React from 'react'

import { AIAnswerCard } from '@/components/search/AIAnswerCard'
import { ResultsLayout } from '@/components/search/ResultsLayout'
import { SearchHeader } from '@/components/search/SearchHeader'
import { SlackShellLayout } from '@/components/search/SlackShellLayout'
import {
  defaultFilters,
  initialQuery,
  mockCategories,
  performSearch,
  type AIAnswer,
  type CategoryKey,
  type MessageResult,
  type SearchFilters,
  type SortKey,
} from '@/components/search/mockData'

export function SearchPage() {
  const [queryText, setQueryText] = React.useState(initialQuery.text)
  const [committedQuery, setCommittedQuery] = React.useState(initialQuery.text)

  const [selectedCategory, setSelectedCategory] = React.useState<CategoryKey>('messages')
  const [filters, setFilters] = React.useState<SearchFilters>(defaultFilters)
  const [sort, setSort] = React.useState<SortKey>('mostRelevant')

  const [aiExpanded, setAiExpanded] = React.useState(false)
  const [aiAnswer, setAiAnswer] = React.useState<AIAnswer>({
    summary: '',
    bullets: [],
    citations: [],
    expanded: false,
  })
  const [results, setResults] = React.useState<MessageResult[]>([])
  const [isAiLoading, setIsAiLoading] = React.useState(true)
  const [isResultsLoading, setIsResultsLoading] = React.useState(true)

  const aiRequestIdRef = React.useRef(0)
  const resultsRequestIdRef = React.useRef(0)

  React.useEffect(() => {
    document.title = `Search: ${committedQuery}`
  }, [committedQuery])

  React.useEffect(() => {
    // AI answer should ONLY refresh when the committed query changes (not on tab/category changes).
    const aiRequestId = ++aiRequestIdRef.current
    const resultsRequestId = ++resultsRequestIdRef.current
    setIsAiLoading(true)
    setIsResultsLoading(true)

    const delayMs = 600 + Math.round(Math.random() * 300)
    const t = window.setTimeout(() => {
      const response = performSearch({
        query: committedQuery,
        filters,
        category: selectedCategory,
        sort,
      })

      if (aiRequestId === aiRequestIdRef.current) {
        setAiAnswer(response.aiAnswer)
        setIsAiLoading(false)
      }

      // Avoid stale results if the user changed category/filters/sort mid-flight.
      if (resultsRequestId === resultsRequestIdRef.current) {
        setResults(response.results)
        setIsResultsLoading(false)
      }
    }, delayMs)

    return () => window.clearTimeout(t)
  }, [committedQuery])

  React.useEffect(() => {
    // Results should refresh as category/filters/sort changes.
    const resultsRequestId = ++resultsRequestIdRef.current
    setIsResultsLoading(true)

    const delayMs = 600 + Math.round(Math.random() * 300)
    const t = window.setTimeout(() => {
      if (resultsRequestId !== resultsRequestIdRef.current) return

      const response = performSearch({
        query: committedQuery,
        filters,
        category: selectedCategory,
        sort,
      })

      setResults(response.results)
      setIsResultsLoading(false)
    }, delayMs)

    return () => window.clearTimeout(t)
  }, [committedQuery, filters, selectedCategory, sort])

  const onSubmitSearch = React.useCallback(() => {
    setCommittedQuery(queryText.trim() || '')
  }, [queryText])

  return (
    <SlackShellLayout>
      <div className="min-h-screen">
        <SearchHeader
          queryText={queryText}
          onChangeQueryText={setQueryText}
          onSubmitSearch={onSubmitSearch}
        />

        <div className="mx-auto w-full max-w-[1140px]">
          <div className="flex items-start justify-between gap-3 px-4 pt-4">
            <h1 className="text-xl font-semibold text-slate-900">
              Search: <span className="font-bold">{committedQuery}</span>
            </h1>
            <button
              type="button"
              className="text-sm font-medium text-indigo-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              aria-label="Give feedback"
            >
              Give feedback
            </button>
          </div>

          <AIAnswerCard
            answer={aiAnswer}
            expanded={aiExpanded}
            onToggleExpanded={() => setAiExpanded((v) => !v)}
            isLoading={isAiLoading}
          />

          <ResultsLayout
            categories={mockCategories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            results={results}
            isLoading={isResultsLoading}
            filters={filters}
            onChangeFilters={setFilters}
            sort={sort}
            onChangeSort={setSort}
          />
        </div>
      </div>
    </SlackShellLayout>
  )
}

