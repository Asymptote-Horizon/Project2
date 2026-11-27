'use client'

import Link from 'next/link'
import { Check, Info, Minus } from 'lucide-react'
import { btn, Card } from '@/components/app/shared'
import { getCareer } from '@/lib/data/careers'
import { type CareerMatch, scoreCareer } from '@/lib/recommend'
import { useAppState, useHydrated } from '@/lib/store'
import { cn } from '@/lib/utils'

export function MatchFactors({ match, compact }: { match: CareerMatch; compact?: boolean }) {
  return (
    <ul className={cn('flex flex-col', compact ? 'gap-2' : 'gap-3')}>
      {match.factors.map((f) => (
        <li key={f.key} className="text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-1.5 font-medium">
              {f.positive ? (
                <Check className="size-3.5 text-accent-foreground" aria-hidden="true" />
              ) : (
                <Minus className="size-3.5 text-muted-foreground" aria-hidden="true" />
              )}
              {f.label}
            </span>
            <span className="text-xs tabular-nums text-muted-foreground">
              {f.points}/{f.max}
            </span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
            <div
              className={cn('h-full rounded-full', f.positive ? 'bg-cyan' : 'bg-border')}
              style={{ width: `${(f.points / f.max) * 100}%` }}
            />
          </div>
          {!compact && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{f.detail}</p>}
        </li>
      ))}
    </ul>
  )
}

export function ScoreDisclaimer() {
  return (
    <p className="flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
      <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
      Match scores are an illustrative compatibility indicator from a simple rule-based points system — not a
      scientifically validated prediction.
    </p>
  )
}

export function CareerMatchPanel({ careerId }: { careerId: string }) {
  const hydrated = useHydrated()
  const { profile } = useAppState()
  const career = getCareer(careerId)
  if (!hydrated || !career) return <div className="h-64 animate-pulse rounded-2xl bg-muted" aria-hidden="true" />

  if (!profile) {
    return (
      <Card>
        <h2 className="text-lg font-semibold">Your match</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Complete your profile to see how this career lines up with your background, skills and preferences.
        </p>
        <Link href="/onboarding" className={cn(btn.primary, 'mt-4')}>
          Start onboarding
        </Link>
      </Card>
    )
  }

  const match = scoreCareer(career, profile)
  return (
    <Card>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Your match</h2>
        <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
          {match.score}/100
        </span>
      </div>
      <div className="mt-4">
        <MatchFactors match={match} />
      </div>
      <div className="mt-4 border-t pt-4">
        <ScoreDisclaimer />
      </div>
    </Card>
  )
}
