'use client'

import { Bookmark, BookmarkCheck, Check, Columns3 } from 'lucide-react'
import { actions, MAX_COMPARE, useAppState } from '@/lib/store'
import type { Career } from '@/lib/types'
import { cn } from '@/lib/utils'

export function CareerActions({ career, size = 'sm' }: { career: Career; size?: 'sm' | 'md' }) {
  const { savedCareers, compare } = useAppState()
  const saved = savedCareers.includes(career.id)
  const comparing = compare.includes(career.id)
  const full = !comparing && compare.length >= MAX_COMPARE

  const base = cn(
    'inline-flex items-center justify-center gap-1.5 rounded-lg border font-semibold transition-colors',
    size === 'sm' ? 'h-8 px-2.5 text-xs' : 'h-10 px-4 text-sm',
  )

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => actions.toggleSaved(career.id, career.title)}
        aria-pressed={saved}
        className={cn(
          base,
          saved ? 'border-primary bg-primary text-primary-foreground' : 'bg-card text-foreground hover:bg-muted',
        )}
      >
        {saved ? <BookmarkCheck className="size-3.5" /> : <Bookmark className="size-3.5" />}
        {saved ? 'Saved' : 'Save'}
      </button>
      <button
        type="button"
        onClick={() => actions.toggleCompare(career.id, career.title)}
        aria-pressed={comparing}
        disabled={full}
        title={full ? `You can compare up to ${MAX_COMPARE} careers` : undefined}
        className={cn(
          base,
          comparing
            ? 'border-cyan bg-accent text-accent-foreground'
            : 'bg-card text-foreground hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50',
        )}
      >
        {comparing ? <Check className="size-3.5" /> : <Columns3 className="size-3.5" />}
        {comparing ? 'Comparing' : full ? 'Compare full' : 'Compare'}
      </button>
    </div>
  )
}
