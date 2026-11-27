'use client'

import { useMemo, useState } from 'react'
import { Bookmark, Search, SearchX } from 'lucide-react'
import { CareerCard } from '@/components/careers/career-card'
import { EmptyState, SampleDataNote } from '@/components/app/shared'
import { CAREERS } from '@/lib/data/careers'
import { CATEGORIES } from '@/lib/data/options'
import { useAppState } from '@/lib/store'
import type { CareerCategory } from '@/lib/types'
import { cn } from '@/lib/utils'

export function CareerExplorer({ initialCategory }: { initialCategory?: CareerCategory }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CareerCategory | 'All'>(initialCategory ?? 'All')
  const [savedOnly, setSavedOnly] = useState(false)
  const { savedCareers } = useAppState()

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return CAREERS.filter((c) => {
      if (category !== 'All' && c.category !== category) return false
      if (savedOnly && !savedCareers.includes(c.id)) return false
      if (!q) return true
      return [c.title, c.summary, c.category, ...c.skills, ...c.opportunities].join(' ').toLowerCase().includes(q)
    })
  }, [query, category, savedOnly, savedCareers])

  const chip = (active: boolean) =>
    cn(
      'shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
      active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:text-foreground',
    )

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search careers</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by career, skill or industry…"
            className="h-11 w-full rounded-xl border bg-card pl-10 pr-4 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
          />
        </label>
        <button
          type="button"
          onClick={() => setSavedOnly((v) => !v)}
          aria-pressed={savedOnly}
          className={cn(chip(savedOnly), 'inline-flex h-11 items-center gap-2 rounded-xl px-4')}
        >
          <Bookmark className="size-4" aria-hidden="true" />
          Saved only ({savedCareers.length})
        </button>
      </div>

      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter by category">
        {(['All', ...CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={category === cat}
            onClick={() => setCategory(cat)}
            className={chip(category === cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Showing <span className="font-semibold text-foreground">{results.length}</span> of {CAREERS.length} careers
        </p>
        <SampleDataNote className="hidden md:block" />
      </div>

      {results.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((c) => (
            <CareerCard key={c.id} career={c} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={savedOnly ? Bookmark : SearchX}
          title={savedOnly ? 'No saved careers here yet' : 'No careers match your search'}
          description={
            savedOnly
              ? 'Save careers that interest you to build a shortlist you can compare later.'
              : 'Try a different keyword or select another category.'
          }
        />
      )}
    </div>
  )
}
