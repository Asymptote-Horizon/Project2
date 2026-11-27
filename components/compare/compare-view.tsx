'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { Columns3, Plus, Route, X } from 'lucide-react'
import { EmptyState, SampleDataNote, Tag } from '@/components/app/shared'
import { CATEGORY_ICONS } from '@/components/careers/category-icon'
import { getCareerDetails } from '@/lib/data/career-details'
import { CAREERS, getCareer } from '@/lib/data/careers'
import { COST_LABEL } from '@/lib/recommend'
import { actions, MAX_COMPARE, useAppState, useHydrated } from '@/lib/store'
import type { Career } from '@/lib/types'

const ROWS: { label: string; render: (c: Career) => React.ReactNode }[] = [
  {
    label: 'Qualifications',
    render: (c) => (
      <ul className="flex flex-col gap-1.5">
        {c.qualifications.map((q) => (
          <li key={q} className="flex gap-2">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
            {q}
          </li>
        ))}
      </ul>
    ),
  },
  { label: 'Education duration', render: (c) => c.duration },
  {
    label: 'Approximate cost',
    render: (c) => (
      <div>
        <p className="font-semibold">{COST_LABEL[c.costLevel]}</p>
        <p className="mt-1 text-muted-foreground">{getCareerDetails(c).indicativeCost}</p>
      </div>
    ),
  },
  {
    label: 'Entrance routes',
    render: (c) => (
      <ul className="flex flex-col gap-1.5">
        {getCareerDetails(c).entranceExams.map((e) => (
          <li key={e} className="flex gap-2">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
            {e}
          </li>
        ))}
      </ul>
    ),
  },
  {
    label: 'Career prospects',
    render: (c) => {
      const d = getCareerDetails(c)
      return (
        <div>
          <p className="font-semibold">{d.growth} outlook</p>
          <p className="mt-1 text-muted-foreground">{d.growthNote}</p>
        </div>
      )
    },
  },
  {
    label: 'Key skills',
    render: (c) => (
      <div className="flex flex-wrap gap-1.5">
        {c.skills.map((s) => (
          <Tag key={s} tone="accent">
            {s}
          </Tag>
        ))}
      </div>
    ),
  },
  {
    label: 'Career opportunities',
    render: (c) => (
      <div className="flex flex-wrap gap-1.5">
        {c.opportunities.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
    ),
  },
  { label: 'Work environment', render: (c) => c.environments.join(', ') },
  { label: 'Suitable streams', render: (c) => c.streams.join(', ') },
]

function SlotPicker({ exclude, onPick }: { exclude: string[]; onPick: (id: string) => void }) {
  return (
    <label className="flex h-full min-h-40 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed bg-card/60 p-4 text-center">
      <span className="flex size-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <Plus className="size-5" aria-hidden="true" />
      </span>
      <span className="text-sm font-medium">Add a career</span>
      <select
        value=""
        onChange={(e) => e.target.value && onPick(e.target.value)}
        className="h-10 w-full max-w-56 rounded-lg border bg-card px-3 text-sm"
      >
        <option value="">Choose a career…</option>
        {CAREERS.filter((c) => !exclude.includes(c.id)).map((c) => (
          <option key={c.id} value={c.id}>
            {c.title}
          </option>
        ))}
      </select>
    </label>
  )
}

export function CompareView({ initialIds }: { initialIds: string[] }) {
  const hydrated = useHydrated()
  const { compare } = useAppState()

  useEffect(() => {
    if (initialIds.length) actions.setCompare(initialIds.filter((id) => getCareer(id)))
  }, [initialIds])

  const careers = compare.map((id) => getCareer(id)).filter((c): c is Career => Boolean(c))
  const slots = Array.from({ length: MAX_COMPARE }, (_, i) => careers[i])

  if (!hydrated) return <div className="h-96 animate-pulse rounded-2xl bg-muted" aria-hidden="true" />

  if (!careers.length) {
    return (
      <div className="flex flex-col gap-6">
        <EmptyState
          icon={Columns3}
          title="Nothing to compare yet"
          description="Add up to three careers from the explorer, or pick one below to start a side-by-side comparison."
          action={{ label: 'Explore careers', href: '/careers' }}
        />
        <div className="mx-auto w-full max-w-sm">
          <SlotPicker exclude={[]} onPick={(id) => actions.toggleCompare(id, getCareer(id)?.title ?? '')} />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between px-1">
        <p className="text-sm text-muted-foreground">
          Comparing <span className="font-semibold text-foreground">{careers.length}</span> of {MAX_COMPARE} careers
        </p>
        <button
          type="button"
          onClick={() => actions.setCompare([])}
          className="text-xs font-semibold text-muted-foreground hover:text-destructive transition-colors"
        >
          Clear comparison
        </button>
      </div>
      <div className="overflow-x-auto rounded-2xl border bg-card shadow-xs">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <caption className="sr-only">Side-by-side career comparison</caption>
          <thead>
            <tr>
              <th scope="col" className="w-44 border-b p-4 align-bottom text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Compare
              </th>
              {slots.map((c, i) => (
                <th key={c?.id ?? `empty-${i}`} scope="col" className="border-b border-l p-4 align-top font-normal">
                  {c ? (
                    <CareerHeader career={c} />
                  ) : (
                    <SlotPicker
                      exclude={compare}
                      onPick={(id) => actions.toggleCompare(id, getCareer(id)?.title ?? '')}
                    />
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.label} className="even:bg-muted/40">
                <th scope="row" className="p-4 align-top text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {row.label}
                </th>
                {slots.map((c, i) => (
                  <td key={c?.id ?? `empty-${i}`} className="border-l p-4 align-top leading-relaxed">
                    {c ? row.render(c) : <span className="text-muted-foreground">—</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <SampleDataNote />
    </div>
  )
}

function CareerHeader({ career }: { career: Career }) {
  const Icon = CATEGORY_ICONS[career.category]
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-cyan">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <button
          type="button"
          onClick={() => actions.toggleCompare(career.id, career.title)}
          className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
          aria-label={`Remove ${career.title} from comparison`}
        >
          <X className="size-4" />
        </button>
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{career.category}</p>
        <Link href={`/careers/${career.id}`} className="font-heading text-base font-bold hover:underline">
          {career.title}
        </Link>
      </div>
      <Link
        href={`/roadmap?career=${career.id}`}
        className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-accent-foreground hover:underline"
      >
        <Route className="size-3.5" aria-hidden="true" />
        Plan this pathway
      </Link>
    </div>
  )
}
