import { getCareerDetails } from '@/lib/data/career-details'
import { CAREERS } from '@/lib/data/careers'
import type { Career, StudentProfile } from '@/lib/types'

export type MatchFactorKey = 'academics' | 'skills' | 'interests' | 'environment' | 'budget' | 'preferences'

export interface MatchFactor {
  key: MatchFactorKey
  label: string
  points: number
  max: number
  detail: string
  positive: boolean
}

export interface CareerMatch {
  career: Career
  score: number
  factors: MatchFactor[]
  reasons: string[]
}

export const MATCH_WEIGHTS: Record<MatchFactorKey, { label: string; max: number }> = {
  interests: { label: 'Interests', max: 25 },
  academics: { label: 'Academic background', max: 25 },
  skills: { label: 'Skills', max: 15 },
  preferences: { label: 'Career preferences', max: 15 },
  environment: { label: 'Work environment', max: 10 },
  budget: { label: 'Education budget', max: 10 },
}

const overlap = (a: string[], b: string[]) => a.filter((x) => b.includes(x))
const budgetRank = { low: 0, medium: 1, high: 2 } as const
const list = (items: string[]) => items.slice(0, 2).join(' & ')

function factor(key: MatchFactorKey, points: number, detail: string): MatchFactor {
  const { label, max } = MATCH_WEIGHTS[key]
  const p = Math.max(0, Math.min(max, Math.round(points)))
  return { key, label, points: p, max, detail, positive: p >= max / 2 }
}

export function scoreCareer(career: Career, profile: StudentProfile): CareerMatch {
  const details = getCareerDetails(career)

  const interests = overlap(career.interests, profile.interests)
  const interestF = factor(
    'interests',
    interests.length >= 2 ? 25 : interests.length * 15,
    interests.length ? `Shares your interest in ${list(interests).toLowerCase()}` : 'None of your selected interests are a core focus',
  )

  const streamFit = career.streams.includes(profile.stream)
  const subjects = overlap(career.subjects, profile.subjects)
  const academicF = factor(
    'academics',
    (streamFit ? 15 : 0) + Math.min(subjects.length, 2) * 5,
    [
      streamFit ? `Your ${profile.stream} stream is a common entry route` : `${profile.stream} is not a typical route — a bridge course may help`,
      subjects.length ? `uses ${list(subjects)}` : '',
    ]
      .filter(Boolean)
      .join('; '),
  )

  const skills = overlap(details.strengths, profile.skills)
  const skillF = factor(
    'skills',
    Math.min(skills.length, 3) * 5,
    skills.length ? `Draws on your ${list(skills).toLowerCase()}` : 'Builds skills you have not selected yet',
  )

  const values = overlap(career.values, profile.values)
  const prefF = factor(
    'preferences',
    values.length >= 2 ? 15 : values.length * 9,
    values.length ? `Offers ${list(values).toLowerCase()}, which you prioritised` : 'Does not emphasise your selected priorities',
  )

  const envFit = career.environments.includes(profile.environment)
  const envF = factor(
    'environment',
    envFit ? 10 : 0,
    envFit ? `Often works in a ${profile.environment.toLowerCase()} setting` : `Usually ${career.environments[0]?.toLowerCase()}, not ${profile.environment.toLowerCase()}`,
  )

  const gap = budgetRank[career.costLevel] - budgetRank[profile.budget]
  const budgetF = factor(
    'budget',
    gap <= 0 ? 10 : gap === 1 ? 5 : 0,
    gap <= 0 ? 'Typical education costs fit your budget' : 'Typical costs exceed your budget — explore scholarships or government institutes',
  )

  const factors = [interestF, academicF, skillF, prefF, envF, budgetF]
  const score = factors.reduce((sum, f) => sum + f.points, 0)
  const reasons = [...factors]
    .filter((f) => f.positive)
    .sort((a, b) => b.points / b.max - a.points / a.max)
    .map((f) => f.detail)

  return { career, score, factors, reasons: reasons.slice(0, 3) }
}

export const POPULAR_CAREER_IDS = [
  'software-engineer',
  'data-scientist',
  'chartered-accountant',
  'doctor-mbbs',
  'ux-designer',
  'corporate-lawyer',
]

export function recommendCareers(profile: StudentProfile | null, limit = 6): CareerMatch[] {
  if (!profile) {
    const popular = POPULAR_CAREER_IDS
      .map((id) => CAREERS.find((c) => c.id === id))
      .filter((c): c is Career => Boolean(c))
      .slice(0, Math.max(3, limit))

    return popular.map((c) => ({
      career: c,
      score: 0,
      factors: [],
      reasons: ['Popular pathway across India'],
    }))
  }

  return CAREERS.map((c) => scoreCareer(c, profile))
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.max(3, limit))
}

export const COST_LABEL: Record<Career['costLevel'], string> = {
  low: 'Economical',
  medium: 'Moderate',
  high: 'Higher investment',
}
