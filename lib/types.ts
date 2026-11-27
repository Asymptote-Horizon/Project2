export type CareerCategory =
  | 'Engineering'
  | 'Technology'
  | 'Healthcare'
  | 'Finance'
  | 'Business'
  | 'Law'
  | 'Design'
  | 'Research'
  | 'Entrepreneurship'
  | 'Government Services'
  | 'Vocational'

export type CostLevel = 'low' | 'medium' | 'high'

export interface Career {
  id: string
  title: string
  category: CareerCategory
  summary: string
  qualifications: string[]
  duration: string
  costLevel: CostLevel
  costNote: string
  skills: string[]
  opportunities: string[]
  subjects: string[]
  interests: string[]
  environments: string[]
  streams: string[]
  values: string[]
  firstSteps: string[]
}

export type OpportunityType =
  | 'Courses'
  | 'Entrance Exams'
  | 'Scholarships'
  | 'Universities'
  | 'Online Learning'
  | 'International'

export interface Opportunity {
  id: string
  type: OpportunityType
  title: string
  provider: string
  description: string
  categories: CareerCategory[]
  mode?: string
  url?: string
}

export type Budget = 'low' | 'medium' | 'high'

export interface StudentProfile {
  name: string
  age: number
  location: string
  educationLevel: string
  stream: string
  subjects: string[]
  skills: string[]
  interests: string[]
  environment: string
  values: string[]
  budget: Budget
  createdAt: string
}

export interface Activity {
  id: string
  text: string
  ts: number
}
