import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/shared'
import { OpportunityExplorer } from '@/components/opportunities/opportunity-explorer'
import { OPPORTUNITY_TYPES } from '@/lib/data/opportunities'

export const metadata: Metadata = { title: 'Opportunities' }

export default async function OpportunitiesPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams
  const initialType = OPPORTUNITY_TYPES.find((t) => t === type)

  return (
    <>
      <PageHeader
        eyebrow="Opportunity explorer"
        title="Courses, exams, scholarships and more"
        description="A curated starting directory of education pathways in India and abroad. Use it to shortlist, then confirm details on official websites."
      />
      <OpportunityExplorer initialType={initialType} />
    </>
  )
}
