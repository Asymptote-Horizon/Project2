import Link from 'next/link'
import { ArrowUpRight, Clock, Wallet } from 'lucide-react'
import { CareerActions } from '@/components/careers/career-actions'
import { CATEGORY_ICONS } from '@/components/careers/category-icon'
import { COST_LABEL } from '@/lib/recommend'
import type { Career } from '@/lib/types'

export function CareerCard({ career, score, reason }: { career: Career; score?: number; reason?: string }) {
  const Icon = CATEGORY_ICONS[career.category]
  return (
    <article className="group flex flex-col rounded-2xl border bg-card p-5 shadow-xs transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        {typeof score === 'number' ? (
          <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
            {score}% fit
          </span>
        ) : (
          <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
            {career.category}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-lg font-semibold">
        <Link href={`/careers/${career.id}`} className="hover:text-accent-foreground">
          {career.title}
        </Link>
      </h3>
      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{career.summary}</p>
      {reason && <p className="mt-2 text-xs font-medium text-accent-foreground">{reason}</p>}
      <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Clock className="size-3.5 shrink-0" aria-hidden="true" />
          <dt className="sr-only">Duration</dt>
          <dd className="line-clamp-1">{career.duration}</dd>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Wallet className="size-3.5 shrink-0" aria-hidden="true" />
          <dt className="sr-only">Cost band</dt>
          <dd>{COST_LABEL[career.costLevel]}</dd>
        </div>
      </dl>
      <div className="mt-5 flex items-center justify-between gap-2 border-t pt-4">
        <CareerActions career={career} />
        <Link
          href={`/careers/${career.id}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          aria-label={`View details for ${career.title}`}
        >
          Details
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
