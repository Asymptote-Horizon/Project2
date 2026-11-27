'use client'

import Link from 'next/link'
import { Bookmark, Clock3, Columns3, MapPin, PencilLine, Route, Sparkles, UserRound } from 'lucide-react'
import { btn, Card, EmptyState, Tag } from '@/components/app/shared'
import { CareerCard } from '@/components/careers/career-card'
import { getCareer } from '@/lib/data/careers'
import { recommendCareers } from '@/lib/recommend'
import { buildRoadmapWithCustom, roadmapProgress } from '@/lib/roadmap'
import { useAppState, useHydrated } from '@/lib/store'
import type { Career } from '@/lib/types'
import { cn } from '@/lib/utils'

function timeAgo(ts: number) {
  const s = Math.round((Date.now() - ts) / 1000)
  if (s < 60) return 'just now'
  const m = Math.round(s / 60)
  if (m < 60) return `${m} min ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h} h ago`
  return `${Math.round(h / 24)} d ago`
}

export function DashboardView() {
  const hydrated = useHydrated()
  const { profile, savedCareers, compare, roadmapDone, roadmapCareer, customMilestones, activity } = useAppState()

  if (!hydrated) return <div className="h-[600px] animate-pulse rounded-2xl bg-muted" aria-hidden="true" />

  const matches = recommendCareers(profile, 3)
  const saved = savedCareers.map(getCareer).filter((c): c is Career => Boolean(c))
  const planCareer = (roadmapCareer ? getCareer(roadmapCareer) : null) ?? saved[0] ?? matches[0]?.career
  const plan = planCareer ? buildRoadmapWithCustom(planCareer, customMilestones) : null
  const { done: planDone, pct: planPct } = plan ? roadmapProgress(plan.milestones, roadmapDone) : { done: 0, pct: 0 }

  const journey = [
    { label: 'Complete profile', done: Boolean(profile), href: '/onboarding' },
    { label: 'Save a career', done: saved.length > 0, href: '/careers' },
    { label: 'Compare options', done: compare.length >= 2, href: '/compare' },
    { label: 'Start roadmap', done: roadmapDone.length > 0, href: '/roadmap' },
  ]
  const journeyDone = journey.filter((j) => j.done).length

  const stats = [
    { icon: Bookmark, label: 'Saved careers', value: saved.length, href: '/careers' },
    { icon: Columns3, label: 'In comparison', value: compare.length, href: '/compare' },
    { icon: Route, label: 'Milestones done', value: roadmapDone.length, href: '/roadmap' },
  ]

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-6 rounded-3xl bg-navy p-6 text-navy-foreground md:flex-row md:items-center md:justify-between md:p-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan">Dashboard</p>
          <h1 className="mt-2 text-3xl font-bold text-white md:text-4xl">
            {profile ? `Welcome back, ${profile.name.split(' ')[0]}` : 'Welcome to CareerNova'}
          </h1>
          <p className="mt-2 max-w-xl text-pretty text-navy-foreground/75">
            {profile
              ? 'Here is where your career exploration stands today. Keep going — every step sharpens your decision.'
              : 'Complete a short profile so we can recommend careers that fit your interests, strengths and budget.'}
          </p>
        </div>
        <Link href={profile ? '/careers' : '/onboarding'} className={cn(btn.primary, 'bg-cyan text-navy hover:bg-cyan/90')}>
          <Sparkles className="size-4" aria-hidden="true" />
          {profile ? 'Explore careers' : 'Discover your career'}
        </Link>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Profile summary</h2>
            <Link href="/onboarding" className={btn.ghost}>
              <PencilLine className="size-4" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Edit</span>
            </Link>
          </div>
          {profile ? (
            <div className="mt-4 flex flex-col gap-4 text-sm">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary font-heading text-base font-bold text-cyan">
                  {profile.name
                    .split(' ')
                    .map((p) => p[0])
                    .slice(0, 2)
                    .join('')
                    .toUpperCase()}
                </span>
                <div>
                  <p className="font-semibold">{profile.name}</p>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="size-3" aria-hidden="true" />
                    {profile.location} · {profile.age} yrs
                  </p>
                </div>
              </div>
              <dl className="grid grid-cols-2 gap-3">
                <div>
                  <dt className="text-xs text-muted-foreground">Education</dt>
                  <dd className="font-medium">{profile.educationLevel}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Stream</dt>
                  <dd className="font-medium">{profile.stream}</dd>
                </div>
              </dl>
              <div>
                <p className="text-xs text-muted-foreground">Top interests</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {profile.interests.slice(0, 4).map((i) => (
                    <Tag key={i} tone="accent">
                      {i}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <EmptyState
              className="mt-4 py-8"
              icon={UserRound}
              title="No profile yet"
              description="Answer four quick steps to personalise CareerNova."
              action={{ label: 'Start onboarding', href: '/onboarding' }}
            />
          )}
        </Card>

        <Card>
          <h2 className="text-lg font-semibold">Progress overview</h2>
          <div className="mt-4 flex items-center gap-4">
            <ProgressRing pct={Math.round((journeyDone / journey.length) * 100)} />
            <div>
              <p className="font-heading text-2xl font-bold">
                {journeyDone}/{journey.length}
              </p>
              <p className="text-sm text-muted-foreground">journey steps complete</p>
            </div>
          </div>
          <ul className="mt-5 flex flex-col gap-2">
            {journey.map((j) => (
              <li key={j.label}>
                <Link href={j.href} className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm hover:bg-muted">
                  <span className={j.done ? 'text-muted-foreground line-through' : 'font-medium'}>{j.label}</span>
                  <span
                    className={`size-2.5 rounded-full ${j.done ? 'bg-cyan' : 'bg-border'}`}
                    aria-label={j.done ? 'Done' : 'Not done'}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold">At a glance</h2>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {stats.map(({ icon: Icon, label, value, href }) => (
              <Link key={label} href={href} className="rounded-xl border p-3 text-center transition-colors hover:border-primary/40">
                <Icon className="mx-auto size-4 text-accent-foreground" aria-hidden="true" />
                <p className="mt-2 font-heading text-2xl font-bold">{value}</p>
                <p className="text-[11px] leading-tight text-muted-foreground">{label}</p>
              </Link>
            ))}
          </div>
          {plan && planCareer && (
            <div className="mt-5 rounded-xl bg-muted/60 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{planCareer.title} roadmap</span>
                <span className="font-semibold">{planPct}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-border">
                <div className="h-full rounded-full bg-primary" style={{ width: `${planPct}%` }} />
              </div>
              <Link href={`/roadmap?career=${planCareer.id}`} className="mt-3 inline-block text-xs font-semibold text-primary hover:underline">
                Continue roadmap →
              </Link>
            </div>
          )}
        </Card>
      </div>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-semibold">{profile ? 'Recommended for you' : 'Popular starting points'}</h2>
            <p className="text-sm text-muted-foreground">
              {profile ? 'Matched to your profile answers' : 'Complete your profile for personalised matches'}
            </p>
          </div>
          <Link href="/careers" className={btn.ghost}>
            View all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {matches.map((m) => (
            <CareerCard
              key={m.career.id}
              career={m.career}
              score={profile ? m.score : undefined}
              reason={profile ? m.reasons[0] : undefined}
            />
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <h2 className="mb-4 text-xl font-semibold">Saved pathways</h2>
          {saved.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              {saved.slice(0, 4).map((c) => (
                <CareerCard key={c.id} career={c} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Bookmark}
              title="No saved pathways yet"
              description="Tap the bookmark on any career to keep it here for quick access and comparison."
              action={{ label: 'Browse careers', href: '/careers' }}
            />
          )}
        </section>
        <section>
          <h2 className="mb-4 text-xl font-semibold">Recent activity</h2>
          <Card className="p-0">
            {activity.length ? (
              <ul className="divide-y">
                {activity.slice(0, 7).map((a) => (
                  <li key={a.id} className="flex items-start gap-3 px-5 py-3.5">
                    <Clock3 className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm leading-snug">{a.text}</p>
                      <p className="text-xs text-muted-foreground">{timeAgo(a.ts)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-5 py-10 text-center text-sm text-muted-foreground">
                Your actions — saving, comparing and completing milestones — will appear here.
              </p>
            )}
          </Card>
        </section>
      </div>
    </div>
  )
}

function ProgressRing({ pct }: { pct: number }) {
  const r = 26
  const c = 2 * Math.PI * r
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-label={`${pct}% complete`}>
      <circle cx="32" cy="32" r={r} fill="none" strokeWidth="7" className="stroke-muted" />
      <circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c - (pct / 100) * c}
        transform="rotate(-90 32 32)"
        className="stroke-cyan transition-all"
      />
    </svg>
  )
}
