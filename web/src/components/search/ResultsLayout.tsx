import type { Category, CategoryKey, MessageResult, SearchFilters, SortKey } from './mockData'
import { CategorySidebar } from './CategorySidebar'
import { ResultsList } from './ResultsList'
import { ResultsToolbar } from './ResultsToolbar'

export function ResultsLayout(props: {
  categories: Category[]
  selectedCategory: CategoryKey
  onSelectCategory: (key: CategoryKey) => void
  results: MessageResult[]
  isLoading: boolean
  filters: SearchFilters
  onChangeFilters: (next: SearchFilters) => void
  sort: SortKey
  onChangeSort: (next: SortKey) => void
}) {
  const {
    categories,
    selectedCategory,
    onSelectCategory,
    results,
    isLoading,
    filters,
    onChangeFilters,
    sort,
    onChangeSort,
  } = props

  return (
    <section className="px-4 pb-8 pt-3">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[280px,1fr]">
        <CategorySidebar
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
        />

        <div className="min-w-0">
          <ResultsToolbar
            selectedCategory={selectedCategory}
            filters={filters}
            onChangeFilters={onChangeFilters}
            sort={sort}
            onChangeSort={onChangeSort}
          />
          <ResultsList selectedCategory={selectedCategory} results={results} isLoading={isLoading} />
        </div>
      </div>
    </section>
  )
}

