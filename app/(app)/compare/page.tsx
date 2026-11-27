import type { Metadata } from 'next'
import Link from 'next/link'
import { GraduationCap } from 'lucide-react'
import { btn, PageHeader } from '@/components/app/shared'
import { CompareView } from '@/components/compare/compare-view'

export const metadata: Metadata = { title: 'Compare Careers' }

export default async function ComparePage({ searchParams }: { searchParams: Promise<{ ids?: string }> }) {
  const { ids } = await searchParams
  const initialIds = ids ? ids.split(',').filter(Boolean).slice(0, 3) : []

  return (
    <>
      <PageHeader
        eyebrow="Decision support"
        title="Compare careers side by side"
        description="Weigh qualifications, duration, cost, skills and opportunities for up to three careers at once."
        actions={
          <Link href="/opportunities" className={btn.outline}>
            <GraduationCap className="size-4" aria-hidden="true" />
            Find opportunities
          </Link>
        }
      />
      <CompareView initialIds={initialIds} />
    </>
  )
}
