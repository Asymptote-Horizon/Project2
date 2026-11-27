'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { BookOpen, Check, Flag, Mountain, Plus, Route, Target, Trash2 } from 'lucide-react'
import { btn, Card, EmptyState, SampleDataNote, Tag } from '@/components/app/shared'
import { CAREERS, getCareer } from '@/lib/data/careers'
import { recommendCareers } from '@/lib/recommend'
import { buildRoadmapWithCustom, roadmapProgress, type Milestone } from '@/lib/roadmap'
import { actions, useAppState, useHydrated } from '@/lib/store'
import { cn } from '@/lib/utils'

export function RoadmapView({ initialCareer }: { initialCareer?: string }) {
  const hydrated = useHydrated()
  const { profile, savedCareers, roadmapDone, roadmapCareer, customMilestones } = useAppState()
  const [picked, setPicked] = useState<string | undefined>(initialCareer)

  useEffect(() => {
    if (initialCareer && getCareer(initialCareer)) actions.setRoadmapCareer(initialCareer)
  }, [initialCareer])

  if (!hydrated) return <div className="h-96 animate-pulse rounded-2xl bg-muted" aria-hidden="true" />

  const fallback = roadmapCareer ?? savedCareers[0] ?? recommendCareers(profile, 1)[0]?.career.id
  const careerId = picked ?? fallback
  const career = careerId ? getCareer(careerId) : undefined

  const options = [
    ...savedCareers.map(getCareer).filter(Boolean),
    ...CAREERS.filter((c) => !savedCareers.includes(c.id)),
  ]

  if (!career) {
    return (
      <EmptyState
        icon={Route}
        title="Choose a pathway to plan"
        description="Complete your profile or save a career, and CareerNova will build a personalised action plan with milestones you can tick off."
        action={{ label: profile ? 'Explore careers' : 'Start onboarding', href: profile ? '/careers' : '/onboarding' }}
      />
    )
  }

  const roadmap = buildRoadmapWithCustom(career, customMilestones)
  const { done, pct } = roadmapProgress(roadmap.milestones, roadmapDone)
  const short = roadmap.milestones.filter((m) => m.phase === 'short')
  const long = roadmap.milestones.filter((m) => m.phase === 'long')

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-6 rounded-3xl bg-navy p-6 text-navy-foreground md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex-1">
          <label htmlFor="roadmap-career" className="text-xs font-semibold uppercase tracking-widest text-cyan">
            Planning pathway
          </label>
          <select
            id="roadmap-career"
            value={career.id}
            onChange={(e) => {
              setPicked(e.target.value)
              actions.setRoadmapCareer(e.target.value)
            }}
            className="mt-2 block h-11 w-full max-w-sm rounded-xl border border-white/15 bg-white/10 px-3 font-heading text-lg font-bold text-white [&>option]:text-foreground"
          >
            {options.map((c) => (
              <option key={c!.id} value={c!.id}>
                {c!.title}
                {savedCareers.includes(c!.id) ? ' (saved)' : ''}
              </option>
            ))}
          </select>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-navy-foreground/75">{career.summary}</p>
        </div>
        <div className="w-full md:w-64">
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-navy-foreground/75">Progress</span>
            <span className="font-heading text-3xl font-bold text-white">{pct}%</span>
          </div>
          <div
            className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/15"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Roadmap completion"
          >
            <div className="h-full rounded-full bg-cyan transition-all" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-2 text-xs text-navy-foreground/75">
            {done} of {roadmap.milestones.length} milestones complete
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <MilestoneGroup icon={Flag} title="Short-term milestones" subtitle="Next 6 months" items={short} done={roadmapDone} customIds={roadmap.customIds} />
          <MilestoneGroup icon={Mountain} title="Long-term milestones" subtitle="1–5 years" items={long} done={roadmapDone} customIds={roadmap.customIds} />
          <AddMilestoneForm careerId={career.id} />
        </div>
        <div className="flex flex-col gap-6">
          <Card>
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <Target className="size-5 text-accent-foreground" aria-hidden="true" /> Skills to develop
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {roadmap.skills.map((s) => (
                <Tag key={s} tone="accent">
                  {s}
                </Tag>
              ))}
            </div>
          </Card>
          <Card>
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <BookOpen className="size-5 text-accent-foreground" aria-hidden="true" /> Courses to explore
            </h2>
            {roadmap.courses.length ? (
              <ul className="mt-3 flex flex-col divide-y">
                {roadmap.courses.map((c) => (
                  <li key={c.id} className="py-3">
                    <p className="text-sm font-medium">{c.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {c.provider}
                      {c.mode ? ` · ${c.mode}` : ''}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">No courses listed for this field yet.</p>
            )}
            <Link href="/opportunities" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
              Browse all opportunities →
            </Link>
          </Card>
          <SampleDataNote />
        </div>
      </div>
    </div>
  )
}

function AddMilestoneForm({ careerId }: { careerId: string }) {
  const [label, setLabel] = useState('')
  const [phase, setPhase] = useState<'short' | 'long'>('short')
  const [error, setError] = useState('')

  return (
    <Card>
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <Plus className="size-5 text-accent-foreground" aria-hidden="true" /> Add your own milestone
      </h2>
      <form
        className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start"
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          const text = label.trim()
          if (text.length < 3) {
            setError('Describe the milestone in at least 3 characters.')
            return
          }
          if (text.length > 120) {
            setError('Keep it under 120 characters.')
            return
          }
          actions.addMilestone(careerId, text, phase)
          setLabel('')
          setError('')
        }}
      >
        <div className="flex flex-1 flex-col gap-1.5">
          <label htmlFor="milestone-label" className="sr-only">
            Milestone description
          </label>
          <input
            id="milestone-label"
            value={label}
            onChange={(e) => {
              setLabel(e.target.value)
              if (error) setError('')
            }}
            maxLength={140}
            placeholder="e.g. Finish an online Python course"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'milestone-error' : undefined}
            className={cn(
              'h-11 rounded-xl border bg-background px-3.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40',
              error && 'border-destructive',
            )}
          />
          {error && (
            <p id="milestone-error" className="text-xs text-destructive">
              {error}
            </p>
          )}
        </div>
        <label htmlFor="milestone-phase" className="sr-only">
          Timeframe
        </label>
        <select
          id="milestone-phase"
          value={phase}
          onChange={(e) => setPhase(e.target.value as 'short' | 'long')}
          className="h-11 rounded-xl border bg-background px-3 text-sm"
        >
          <option value="short">Short-term</option>
          <option value="long">Long-term</option>
        </select>
        <button type="submit" className={btn.primary}>
          Add
        </button>
      </form>
    </Card>
  )
}

function MilestoneGroup({
  icon: Icon,
  title,
  subtitle,
  items,
  done,
  customIds,
}: {
  icon: typeof Flag
  title: string
  subtitle: string
  items: Milestone[]
  done: string[]
  customIds: Set<string>
}) {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Icon className="size-5 text-accent-foreground" aria-hidden="true" /> {title}
        </h2>
        <span className="text-xs font-medium text-muted-foreground">{subtitle}</span>
      </div>
      <ul className="mt-4 flex flex-col gap-2">
        {items.map((m) => {
          const checked = done.includes(m.id)
          return (
            <li key={m.id} className="flex items-start gap-2">
              <label
                className={cn(
                  'flex flex-1 cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors',
                  checked ? 'border-cyan/50 bg-accent/40' : 'hover:bg-muted/60',
                )}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => actions.toggleMilestone(m.id, m.label)}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border-2 peer-focus-visible:ring-3 peer-focus-visible:ring-ring/40',
                    checked ? 'border-primary bg-primary text-cyan' : 'border-border bg-card',
                  )}
                  aria-hidden="true"
                >
                  {checked && <Check className="size-3.5" strokeWidth={3} />}
                </span>
                <span className="flex-1">
                  <span className={cn('block text-sm font-medium', checked && 'text-muted-foreground line-through')}>
                    {m.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{m.detail}</span>
                </span>
                <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                  {m.horizon}
                </span>
              </label>
              {customIds.has(m.id) && (
                <button
                  type="button"
                  onClick={() => actions.removeMilestone(m.id)}
                  className="mt-2 rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                  aria-label={`Remove milestone: ${m.label}`}
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
