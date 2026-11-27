'use client'

import { useMemo, useState } from 'react'
import {
  Award,
  BookOpen,
  Building2,
  ExternalLink,
  Globe2,
  Laptop,
  PenLine,
  Search,
  SearchX,
  type LucideIcon,
} from 'lucide-react'
import { EmptyState, SampleDataNote, Tag } from '@/components/app/shared'
import { CATEGORIES } from '@/lib/data/options'
import { OPPORTUNITIES, OPPORTUNITY_TYPES } from '@/lib/data/opportunities'
import { actions } from '@/lib/store'
import type { CareerCategory, OpportunityType } from '@/lib/types'
import { cn } from '@/lib/utils'

const TYPE_ICONS: Record<OpportunityType, LucideIcon> = {
  Courses: BookOpen,
  'Entrance Exams': PenLine,
  Scholarships: Award,
  Universities: Building2,
  'Online Learning': Laptop,
  International: Globe2,
}

export function OpportunityExplorer({ initialType }: { initialType?: OpportunityType }) {
  const [type, setType] = useState<OpportunityType | 'All'>(initialType ?? 'All')
  const [category, setCategory] = useState<CareerCategory | 'All'>('All')
  const [query, setQuery] = useState('')

  const counts = useMemo(() => {
    const map = new Map<string, number>()
    for (const o of OPPORTUNITIES) map.set(o.type, (map.get(o.type) ?? 0) + 1)
    return map
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return OPPORTUNITIES.filter((o) => {
      if (type !== 'All' && o.type !== type) return false
      if (category !== 'All' && !o.categories.includes(category)) return false
      if (!q) return true
      return `${o.title} ${o.provider} ${o.description}`.toLowerCase().includes(q)
    })
  }, [type, category, query])

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" role="group" aria-label="Opportunity type">
        {OPPORTUNITY_TYPES.map((t) => {
          const Icon = TYPE_ICONS[t]
          const active = type === t
          return (
            <button
              key={t}
              type="button"
              aria-pressed={active}
              onClick={() => setType(active ? 'All' : t)}
              className={cn(
                'flex flex-col items-start gap-3 rounded-2xl border p-4 text-left transition-colors',
                active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:border-primary/40',
              )}
            >
              <Icon className={cn('size-5', active ? 'text-cyan' : 'text-accent-foreground')} aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold">{t}</span>
                <span className={cn('text-xs', active ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
                  {counts.get(t) ?? 0} listed
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="flex flex-col gap-3 md:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search opportunities</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses, exams, scholarships…"
            className="h-11 w-full rounded-xl border bg-card pl-10 pr-4 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
          />
        </label>
        <label className="flex items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">Field</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as CareerCategory | 'All')}
            className="h-11 rounded-xl border bg-card px-3 text-sm"
          >
            <option value="All">All fields</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {results.length} {results.length === 1 ? 'result' : 'results'}
        {type !== 'All' && ` in ${type}`}
      </p>

      {results.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {results.map((o) => {
            const Icon = TYPE_ICONS[o.type]
            return (
              <article key={o.id} className="flex flex-col rounded-2xl border bg-card p-5 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
                  <Icon className="size-4" aria-hidden="true" />
                  {o.type}
                </div>
                <h3 className="mt-3 text-base font-semibold">{o.title}</h3>
                <p className="text-sm text-muted-foreground">{o.provider}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed">{o.description}</p>
                {o.mode && <p className="mt-3 text-xs font-medium text-muted-foreground">{o.mode}</p>}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {o.categories.map((c) => (
                    <Tag key={c}>{c}</Tag>
                  ))}
                </div>
                {o.url && (
                  <a
                    href={o.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => actions.logActivity(`Visited the official site for ${o.title}`)}
                    className="mt-4 inline-flex w-fit items-center gap-1.5 border-t pt-4 text-sm font-semibold text-primary hover:underline"
                  >
                    Official website
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </article>
            )
          })}
        </div>
      ) : (
        <EmptyState
          icon={SearchX}
          title="No opportunities found"
          description="Try clearing the field filter or searching for a broader term."
        />
      )}
      <SampleDataNote />
    </div>
  )
}
