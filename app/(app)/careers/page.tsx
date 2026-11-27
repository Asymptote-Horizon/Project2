import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/shared'
import { CareerExplorer } from '@/components/careers/career-explorer'
import { CATEGORIES } from '@/lib/data/options'
import type { CareerCategory } from '@/lib/types'

export const metadata: Metadata = { title: 'Explore Careers' }

export default async function CareersPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams
  const initial = CATEGORIES.find((c) => c === category) as CareerCategory | undefined

  return (
    <>
      <PageHeader
        eyebrow="Career discovery"
        title="Explore career pathways"
        description="Browse careers across eleven fields. Save the ones that interest you and add up to three to compare side by side."
      />
      <CareerExplorer initialCategory={initial} />
    </>
  )
}
