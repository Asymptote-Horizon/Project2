import type { Opportunity, OpportunityType } from '@/lib/types'

export const OPPORTUNITY_TYPES: OpportunityType[] = [
  'Courses',
  'Entrance Exams',
  'Scholarships',
  'Universities',
  'Online Learning',
  'International',
]

// Illustrative directory. Descriptions are intentionally general: always
// confirm eligibility, dates and fees on the official website.
export const OPPORTUNITIES: Opportunity[] = [
  { id: 'c-btech', type: 'Courses', title: 'B.Tech / B.E.', provider: 'Engineering colleges across India', description: 'Undergraduate engineering degree with specialisations such as CSE, Mechanical, Civil and Electrical.', categories: ['Engineering', 'Technology'], mode: 'Full-time · 4 years' },
  { id: 'c-bca', type: 'Courses', title: 'BCA / B.Sc Computer Science', provider: 'Universities and colleges', description: 'Computing-focused degrees covering programming, databases and software development.', categories: ['Technology'], mode: 'Full-time · 3–4 years' },
  { id: 'c-mbbs', type: 'Courses', title: 'MBBS', provider: 'Medical colleges', description: 'Undergraduate medical degree with clinical training and internship.', categories: ['Healthcare'], mode: 'Full-time · 5.5 years' },
  { id: 'c-bcom', type: 'Courses', title: 'B.Com / BBA', provider: 'Universities and colleges', description: 'Commerce and management foundations for finance, business and entrepreneurship careers.', categories: ['Finance', 'Business', 'Entrepreneurship'], mode: 'Full-time · 3–4 years' },
  { id: 'c-llb', type: 'Courses', title: 'Integrated BA LLB / BBA LLB', provider: 'Law universities and colleges', description: 'Five-year integrated law degree combining a bachelor’s programme with legal studies.', categories: ['Law'], mode: 'Full-time · 5 years' },
  { id: 'c-bdes', type: 'Courses', title: 'B.Des', provider: 'Design institutes', description: 'Studio-based design programme across communication, product, fashion and interaction design.', categories: ['Design'], mode: 'Full-time · 4 years' },
  { id: 'c-iti', type: 'Courses', title: 'ITI Trade Certificates', provider: 'Industrial Training Institutes', description: 'Skill-based vocational training in trades such as Electrician, Fitter and Mechanic.', categories: ['Vocational', 'Engineering'], mode: 'Full-time · 1–2 years' },
  { id: 'c-bsms', type: 'Courses', title: 'Integrated BS-MS', provider: 'Research institutes and universities', description: 'Research-oriented science programme combining undergraduate and master’s study.', categories: ['Research'], mode: 'Full-time · 5 years' },

  { id: 'e-jee', type: 'Entrance Exams', title: 'JEE Main', provider: 'National Testing Agency', description: 'National-level engineering entrance examination used for admission to many engineering programmes.', categories: ['Engineering', 'Technology'], url: 'https://jeemain.nta.nic.in' },
  { id: 'e-neet', type: 'Entrance Exams', title: 'NEET-UG', provider: 'National Testing Agency', description: 'National-level entrance examination for undergraduate medical and allied programmes.', categories: ['Healthcare'], url: 'https://neet.nta.nic.in' },
  { id: 'e-cuet', type: 'Entrance Exams', title: 'CUET-UG', provider: 'National Testing Agency', description: 'Common entrance test used by many central and participating universities for UG admissions.', categories: ['Business', 'Finance', 'Research', 'Law', 'Design'], url: 'https://cuet.nta.nic.in' },
  { id: 'e-clat', type: 'Entrance Exams', title: 'CLAT', provider: 'Consortium of National Law Universities', description: 'Entrance test for law programmes at participating National Law Universities.', categories: ['Law'], url: 'https://consortiumofnlus.ac.in' },
  { id: 'e-upsc', type: 'Entrance Exams', title: 'UPSC Civil Services Examination', provider: 'Union Public Service Commission', description: 'Examination for recruitment to the IAS, IPS, IFS and other central services.', categories: ['Government Services'], url: 'https://upsc.gov.in' },
  { id: 'e-ca', type: 'Entrance Exams', title: 'CA Foundation', provider: 'Institute of Chartered Accountants of India', description: 'Entry-level examination of the Chartered Accountancy course.', categories: ['Finance'], url: 'https://www.icai.org' },

  { id: 's-nsp', type: 'Scholarships', title: 'National Scholarship Portal', provider: 'Government of India', description: 'A single portal listing multiple central and state scholarship schemes for students.', categories: ['Engineering', 'Technology', 'Healthcare', 'Finance', 'Business', 'Law', 'Design', 'Research', 'Vocational'], url: 'https://scholarships.gov.in' },
  { id: 's-state', type: 'Scholarships', title: 'State Government Scholarships', provider: 'State education departments', description: 'Many states run merit and need-based scholarships. Check your state’s official education portal.', categories: ['Engineering', 'Healthcare', 'Business', 'Law', 'Research', 'Vocational'] },
  { id: 's-inst', type: 'Scholarships', title: 'Institutional Fee Waivers', provider: 'Individual universities', description: 'Many institutions offer need-based fee waivers or merit scholarships. Ask the admissions office.', categories: ['Engineering', 'Technology', 'Design', 'Law', 'Business'] },
  { id: 's-csr', type: 'Scholarships', title: 'Corporate & Foundation Scholarships', provider: 'CSR programmes and foundations', description: 'Private foundations and companies often fund scholarships for specific fields or communities.', categories: ['Technology', 'Engineering', 'Healthcare', 'Entrepreneurship', 'Research'] },

  { id: 'u-iit', type: 'Universities', title: 'Indian Institutes of Technology (IITs)', provider: 'Institutes of National Importance', description: 'Premier institutes for engineering, sciences and research.', categories: ['Engineering', 'Technology', 'Research'] },
  { id: 'u-aiims', type: 'Universities', title: 'AIIMS & Government Medical Colleges', provider: 'Public medical institutions', description: 'Government medical institutions offering medical education and research.', categories: ['Healthcare'] },
  { id: 'u-nlu', type: 'Universities', title: 'National Law Universities (NLUs)', provider: 'Autonomous law universities', description: 'Specialised universities offering integrated law programmes.', categories: ['Law'] },
  { id: 'u-nid', type: 'Universities', title: 'National Institutes of Design & NIFT', provider: 'Design institutions', description: 'Leading public design institutes for product, communication and fashion design.', categories: ['Design'] },
  { id: 'u-central', type: 'Universities', title: 'Central Universities', provider: 'Government of India', description: 'Multi-disciplinary universities offering arts, commerce, science and professional programmes.', categories: ['Business', 'Finance', 'Research', 'Law'] },
  { id: 'u-iim', type: 'Universities', title: 'Indian Institutes of Management (IIMs)', provider: 'Institutes of National Importance', description: 'Management institutes offering postgraduate and integrated programmes.', categories: ['Business', 'Finance', 'Entrepreneurship'] },

  { id: 'o-swayam', type: 'Online Learning', title: 'SWAYAM', provider: 'Ministry of Education', description: 'Free online courses from Indian universities across a wide range of subjects.', categories: ['Engineering', 'Technology', 'Business', 'Research', 'Law', 'Finance'], url: 'https://swayam.gov.in', mode: 'Online · Self-paced' },
  { id: 'o-nptel', type: 'Online Learning', title: 'NPTEL', provider: 'IITs and IISc', description: 'Engineering and science courses with optional proctored certification.', categories: ['Engineering', 'Technology', 'Research'], url: 'https://nptel.ac.in', mode: 'Online · Semester-based' },
  { id: 'o-skill', type: 'Online Learning', title: 'Skill India Digital', provider: 'Government of India', description: 'Vocational and skill-development courses and resources.', categories: ['Vocational', 'Entrepreneurship', 'Technology'], url: 'https://www.skillindiadigital.gov.in', mode: 'Online · Self-paced' },
  { id: 'o-mooc', type: 'Online Learning', title: 'Global MOOC platforms', provider: 'Coursera, edX, Khan Academy', description: 'University-backed online courses; many offer free audit options or financial aid.', categories: ['Technology', 'Design', 'Business', 'Finance', 'Healthcare'], mode: 'Online · Flexible' },

  { id: 'i-ug', type: 'International', title: 'Undergraduate Study Abroad', provider: 'Universities in the UK, US, Canada, Australia, Germany and more', description: 'Bachelor’s programmes abroad. Requirements typically include academic records, language tests and applications.', categories: ['Engineering', 'Technology', 'Business', 'Design', 'Research'] },
  { id: 'i-pg', type: 'International', title: 'Postgraduate & Research Abroad', provider: 'International universities', description: 'Master’s and PhD routes, often with assistantships or scholarships for research programmes.', categories: ['Research', 'Technology', 'Engineering', 'Healthcare', 'Finance'] },
  { id: 'i-public', type: 'International', title: 'Public & Low-tuition Universities', provider: 'e.g. Germany, Norway, France', description: 'Some countries offer low or no tuition at public universities; living costs still apply.', categories: ['Engineering', 'Research', 'Technology'] },
  { id: 'i-sch', type: 'International', title: 'Government & University Scholarships Abroad', provider: 'Foreign governments and universities', description: 'Merit and need-based scholarships offered by host countries and universities.', categories: ['Research', 'Engineering', 'Law', 'Business', 'Healthcare'] },
]
