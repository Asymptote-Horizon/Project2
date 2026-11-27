import { OPPORTUNITIES } from '@/lib/data/opportunities'
import type { Career, Opportunity } from '@/lib/types'

export interface Milestone {
  id: string
  label: string
  detail: string
  phase: 'short' | 'long'
  horizon: string
}

export interface Roadmap {
  career: Career
  milestones: Milestone[]
  skills: string[]
  courses: Opportunity[]
}

export function buildRoadmapWithCustom(
  career: Career,
  custom: { id: string; careerId: string; label: string; phase: 'short' | 'long' }[],
): Roadmap & { customIds: Set<string> } {
  const base = buildRoadmap(career)
  const mine = custom.filter((m) => m.careerId === career.id)
  const extra: Milestone[] = mine.map((m) => ({
    id: m.id,
    label: m.label,
    detail: 'Your own milestone',
    phase: m.phase,
    horizon: m.phase === 'short' ? 'Custom · soon' : 'Custom · later',
  }))
  return { ...base, milestones: [...base.milestones, ...extra], customIds: new Set(mine.map((m) => m.id)) }
}

export function roadmapProgress(milestones: Milestone[], done: string[]) {
  const count = milestones.filter((m) => done.includes(m.id)).length
  return { done: count, total: milestones.length, pct: milestones.length ? Math.round((count / milestones.length) * 100) : 0 }
}

export function buildRoadmap(career: Career): Roadmap {
  const p = career.id
  const short: Milestone[] = [
    ...career.firstSteps.map((step, i) => ({
      id: `${p}:s${i}`,
      label: step,
      detail: 'Recommended starting action',
      phase: 'short' as const,
      horizon: i === 0 ? 'This month' : 'Next 3 months',
    })),
    {
      id: `${p}:s-talk`,
      label: `Speak with a working ${career.title.toLowerCase()}`,
      detail: 'Ask about daily work, challenges and how they started',
      phase: 'short',
      horizon: 'Next 3 months',
    },
    {
      id: `${p}:s-verify`,
      label: 'Verify admission requirements on official websites',
      detail: 'Note eligibility, important dates and fees for your shortlisted programmes',
      phase: 'short',
      horizon: 'Next 6 months',
    },
  ]

  const long: Milestone[] = [
    {
      id: `${p}:l-qual`,
      label: `Pursue: ${career.qualifications[0]}`,
      detail: `Typical duration: ${career.duration}`,
      phase: 'long',
      horizon: '1–2 years',
    },
    {
      id: `${p}:l-intern`,
      label: 'Complete at least one internship or live project',
      detail: `Target areas: ${career.opportunities.slice(0, 2).join(', ')}`,
      phase: 'long',
      horizon: '2–3 years',
    },
    {
      id: `${p}:l-portfolio`,
      label: 'Build a portfolio or record of achievements',
      detail: 'Projects, certificates, publications or competitions',
      phase: 'long',
      horizon: '2–4 years',
    },
    {
      id: `${p}:l-entry`,
      label: 'Apply for entry-level roles or advanced study',
      detail: career.qualifications[1] ? `Consider: ${career.qualifications[1]}` : 'Decide between work and further study',
      phase: 'long',
      horizon: '3–5 years',
    },
  ]

  const courses = OPPORTUNITIES.filter(
    (o) => (o.type === 'Courses' || o.type === 'Online Learning') && o.categories.includes(career.category),
  ).slice(0, 4)

  return { career, milestones: [...short, ...long], skills: career.skills, courses }
}
