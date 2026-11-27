import type { CareerCategory } from '@/lib/types'

export const EDUCATION_LEVELS = [
  'Class 12 (pursuing)',
  'Class 12 (completed)',
  'Diploma',
  'Undergraduate (pursuing)',
  'Undergraduate (completed)',
  'Postgraduate',
]

export const STREAMS = [
  'Science (PCM)',
  'Science (PCB)',
  'Science (PCMB)',
  'Commerce',
  'Arts / Humanities',
  'Vocational / Diploma',
]

export const SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'Economics',
  'Accountancy',
  'Business Studies',
  'History',
  'Political Science',
  'Psychology',
  'English',
  'Fine Arts',
  'Geography',
]

export const SKILLS = [
  'Problem solving',
  'Analytical thinking',
  'Communication',
  'Creativity',
  'Leadership',
  'Attention to detail',
  'Empathy',
  'Numerical ability',
  'Teamwork',
  'Technical aptitude',
  'Persuasion',
  'Time management',
]

export const INTERESTS = [
  'Building things',
  'Coding & software',
  'Helping people',
  'Healthcare & medicine',
  'Money & markets',
  'Leading teams',
  'Debating & justice',
  'Visual design',
  'Research & discovery',
  'Starting ventures',
  'Public service',
  'Hands-on technical work',
  'Writing & communication',
  'Data & analysis',
]

export const ENVIRONMENTS = [
  'Office / corporate',
  'Lab / research',
  'Hospital / clinic',
  'Field / on-site',
  'Studio / creative space',
  'Remote / flexible',
  'Public sector office',
]

export const VALUES = [
  'High earning potential',
  'Job stability',
  'Social impact',
  'Creativity & expression',
  'Work-life balance',
  'Global opportunities',
  'Independence',
]

export const BUDGETS = [
  { value: 'low', label: 'Economical', hint: 'Prefer government / low-fee options' },
  { value: 'medium', label: 'Moderate', hint: 'Open to mid-range private options' },
  { value: 'high', label: 'Flexible', hint: 'Can consider premium or overseas study' },
] as const

export const CATEGORIES: CareerCategory[] = [
  'Engineering',
  'Technology',
  'Healthcare',
  'Finance',
  'Business',
  'Law',
  'Design',
  'Research',
  'Entrepreneurship',
  'Government Services',
  'Vocational',
]
