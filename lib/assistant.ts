import { CAREERS } from '@/lib/data/careers'
import { OPPORTUNITIES } from '@/lib/data/opportunities'
import { CATEGORIES } from '@/lib/data/options'
import { COST_LABEL, recommendCareers } from '@/lib/recommend'
import type { Career, StudentProfile } from '@/lib/types'

export interface AssistantReply {
  intro: string
  bullets?: string[]
  careers?: string[]
  links?: { label: string; href: string }[]
}

export const SUGGESTED_QUESTIONS = [
  'Which careers suit my profile?',
  'What can I do after Commerce?',
  'Compare Software Engineer and Data Scientist',
  'Affordable careers with good stability',
  'How do I become a Chartered Accountant?',
  'Where can I find scholarships?',
  'What are my options to study abroad?',
  'Tell me about design careers',
]

const STREAM_KEYWORDS: Record<string, string> = {
  commerce: 'Commerce',
  arts: 'Arts / Humanities',
  humanities: 'Arts / Humanities',
  pcm: 'Science (PCM)',
  pcb: 'Science (PCB)',
  biology: 'Science (PCB)',
  diploma: 'Vocational / Diploma',
  vocational: 'Vocational / Diploma',
}

const ALIASES: Record<string, string> = {
  ca: 'chartered-accountant',
  doctor: 'doctor-mbbs',
  mbbs: 'doctor-mbbs',
  dentist: 'dentist',
  dental: 'dentist',
  nurse: 'nurse',
  nursing: 'nurse',
  pharmacist: 'pharmacist',
  pharmacy: 'pharmacist',
  pharma: 'pharmacist',
  economist: 'economist',
  economics: 'economist',
  ias: 'civil-services',
  upsc: 'civil-services',
  developer: 'software-engineer',
  programmer: 'software-engineer',
  software: 'software-engineer',
  coding: 'software-engineer',
  data: 'data-scientist',
  ai: 'data-scientist',
  ml: 'data-scientist',
  cyber: 'cybersecurity-analyst',
  security: 'cybersecurity-analyst',
  ux: 'ux-designer',
  designer: 'ux-designer',
  graphic: 'graphic-designer',
  psychologist: 'clinical-psychologist',
  psychology: 'clinical-psychologist',
  lawyer: 'corporate-lawyer',
  law: 'corporate-lawyer',
  banker: 'investment-analyst',
  banking: 'investment-analyst',
  investment: 'investment-analyst',
  consultant: 'management-consultant',
  consulting: 'management-consultant',
  hr: 'hr-manager',
  marketing: 'marketing-manager',
  founder: 'startup-founder',
  startup: 'startup-founder',
  entrepreneur: 'startup-founder',
  army: 'defence-officer',
  defence: 'defence-officer',
  military: 'defence-officer',
  electrician: 'electrician-technician',
  chef: 'chef-hospitality',
  civil: 'civil-engineer',
  mechanical: 'mechanical-engineer',
  scientist: 'scientist-researcher',
  researcher: 'scientist-researcher',
}

function findCareers(q: string): Career[] {
  const found = new Map<string, Career>()
  for (const c of CAREERS) {
    const title = c.title.toLowerCase()
    const core = title.split(/[(/]/)[0].trim()
    if (q.includes(core)) found.set(c.id, c)
  }
  const words = q.split(/[^a-z]+/)
  for (const [alias, id] of Object.entries(ALIASES)) {
    if (words.includes(alias)) {
      const c = CAREERS.find((x) => x.id === id)
      if (c) found.set(c.id, c)
    }
  }
  return [...found.values()]
}

function describe(c: Career): AssistantReply {
  return {
    intro: `${c.title} (${c.category}): ${c.summary}`,
    bullets: [
      `Typical qualifications: ${c.qualifications.join('; ')}`,
      `Education duration: ${c.duration}`,
      `Indicative cost band: ${COST_LABEL[c.costLevel]} — ${c.costNote}`,
      `Key skills: ${c.skills.join(', ')}`,
      `Where you could work: ${c.opportunities.join(', ')}`,
    ],
    careers: [c.id],
    links: [
      { label: `View ${c.title} details`, href: `/careers/${c.id}` },
      { label: 'Build my roadmap', href: `/roadmap?career=${c.id}` },
    ],
  }
}

export function respond(input: string, profile: StudentProfile | null): AssistantReply {
  const q = input.toLowerCase()
  const careers = findCareers(q)

  if ((q.includes('compare') || q.includes(' vs ') || q.includes('versus')) && careers.length >= 2) {
    const [a, b] = careers
    return {
      intro: `Here is a quick side-by-side of ${a.title} and ${b.title}.`,
      bullets: [
        `Duration — ${a.title}: ${a.duration} · ${b.title}: ${b.duration}`,
        `Cost band — ${a.title}: ${COST_LABEL[a.costLevel]} · ${b.title}: ${COST_LABEL[b.costLevel]}`,
        `Core skills — ${a.title}: ${a.skills.slice(0, 3).join(', ')} · ${b.title}: ${b.skills.slice(0, 3).join(', ')}`,
        `Work settings — ${a.title}: ${a.environments.join(', ')} · ${b.title}: ${b.environments.join(', ')}`,
      ],
      careers: [a.id, b.id],
      links: [{ label: 'Open full comparison', href: `/compare?ids=${a.id},${b.id}` }],
    }
  }

  if (careers.length === 1) return describe(careers[0])

  if (/(suit|recommend|best for me|my profile|match)/.test(q)) {
    if (!profile) {
      return {
        intro: 'I can personalise suggestions once you complete your profile. It takes about three minutes.',
        links: [{ label: 'Start onboarding', href: '/onboarding' }],
      }
    }
    const recs = recommendCareers(profile, 4)
    return {
      intro: `Based on your interests (${profile.interests.slice(0, 2).join(', ') || 'not specified'}) and your ${profile.stream} background, these look promising, ${profile.name.split(' ')[0]}:`,
      bullets: recs.map((r) => `${r.career.title} — ${r.score}% fit. ${r.reasons[0] ?? ''}`),
      careers: recs.map((r) => r.career.id),
      links: [{ label: 'See all recommendations', href: '/dashboard' }],
    }
  }

  if (/(scholarship|financial aid|fee waiver|funding)/.test(q)) {
    const items = OPPORTUNITIES.filter((o) => o.type === 'Scholarships')
    return {
      intro: 'Good places to start looking for funding. Always confirm eligibility and deadlines on the official website.',
      bullets: items.map((o) => `${o.title} — ${o.description}`),
      links: [{ label: 'Browse scholarships', href: '/opportunities?type=Scholarships' }],
    }
  }

  if (/(abroad|international|overseas|foreign)/.test(q)) {
    const items = OPPORTUNITIES.filter((o) => o.type === 'International')
    return {
      intro: 'International pathways to consider:',
      bullets: items.map((o) => `${o.title} — ${o.description}`),
      links: [{ label: 'Explore international options', href: '/opportunities?type=International' }],
    }
  }

  if (/(exam|entrance|test)/.test(q)) {
    const items = OPPORTUNITIES.filter((o) => o.type === 'Entrance Exams')
    return {
      intro: 'Common entrance examinations by field. Check the official site for current eligibility and dates.',
      bullets: items.map((o) => `${o.title} (${o.provider}) — ${o.description}`),
      links: [{ label: 'View entrance exams', href: '/opportunities?type=Entrance%20Exams' }],
    }
  }

  if (/(afford|cheap|low cost|budget|economical|stab)/.test(q)) {
    const picks = CAREERS.filter((c) => c.costLevel === 'low')
    return {
      intro: 'These pathways tend to have more economical education routes (illustrative bands):',
      bullets: picks.map((c) => `${c.title} — ${c.costNote}`),
      careers: picks.slice(0, 4).map((c) => c.id),
    }
  }

  const streamKey = Object.keys(STREAM_KEYWORDS).find((k) => q.split(/[^a-z]+/).includes(k))
  if (streamKey) {
    const stream = STREAM_KEYWORDS[streamKey]
    const picks = CAREERS.filter((c) => c.streams.includes(stream))
    return {
      intro: `With a ${stream} background, you have ${picks.length} pathways in our sample library. A few highlights:`,
      bullets: picks.slice(0, 6).map((c) => `${c.title} (${c.category}) — ${c.summary}`),
      careers: picks.slice(0, 4).map((c) => c.id),
      links: [{ label: 'Explore all careers', href: '/careers' }],
    }
  }

  const category = CATEGORIES.find((cat) => q.includes(cat.toLowerCase().split(' ')[0]))
  if (category) {
    const picks = CAREERS.filter((c) => c.category === category)
    return {
      intro: `Careers in ${category} from our sample library:`,
      bullets: picks.map((c) => `${c.title} — ${c.summary}`),
      careers: picks.map((c) => c.id),
      links: [{ label: `Browse ${category}`, href: `/careers?category=${encodeURIComponent(category)}` }],
    }
  }

  if (careers.length > 1) return describe(careers[0])

  return {
    intro:
      "I'm a scripted guide that answers from CareerNova's sample career library. Try asking about a specific career, a stream like Commerce or Science, entrance exams, scholarships, or studying abroad.",
    links: [
      { label: 'Explore careers', href: '/careers' },
      { label: 'Complete my profile', href: '/onboarding' },
    ],
  }
}
