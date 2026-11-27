import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/shared'
import { RoadmapView } from '@/components/roadmap/roadmap-view'
import { getCareer } from '@/lib/data/careers'

export const metadata: Metadata = { title: 'My Roadmap' }

export default async function RoadmapPage({ searchParams }: { searchParams: Promise<{ career?: string }> }) {
  const { career } = await searchParams
  const initialCareer = career && getCareer(career) ? career : undefined

  return (
    <>
      <PageHeader
        eyebrow="Personalised action plan"
        title="Your career roadmap"
        description="Concrete short- and long-term milestones for your chosen pathway. Tick them off as you go — progress is saved on this device."
      />
      <RoadmapView key={initialCareer ?? 'default'} initialCareer={initialCareer} />
    </>
  )
}
