import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Bot,
  Columns3,
  Compass,
  GraduationCap,
  Route,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { btn } from '@/components/app/shared'
import { CATEGORY_ICONS } from '@/components/careers/category-icon'
import { CAREERS } from '@/lib/data/careers'
import { CATEGORIES } from '@/lib/data/options'
import { cn } from '@/lib/utils'

const FEATURES = [
  { icon: Compass, title: 'Personalised discovery', text: 'Careers matched to your subjects, skills, interests, values and budget.' },
  { icon: Columns3, title: 'Side-by-side comparison', text: 'Weigh qualifications, duration, cost and opportunities for up to three careers.' },
  { icon: GraduationCap, title: 'Opportunity explorer', text: 'Courses, entrance exams, scholarships, universities and study-abroad routes.' },
  { icon: Bot, title: 'Career guide', text: 'A scripted assistant that answers common questions from our career library.' },
  { icon: Route, title: 'Actionable roadmap', text: 'Short- and long-term milestones you can tick off as you progress.' },
  { icon: ShieldCheck, title: 'Private by default', text: 'Your profile and progress are stored only in your browser.' },
]

const STEPS = [
  { icon: UserRound, title: 'Build your profile', text: 'Answer four short steps about your education, strengths and goals.' },
  { icon: Compass, title: 'Discover & save', text: 'Explore matched careers across eleven fields and save the ones you like.' },
  { icon: Columns3, title: 'Compare & explore', text: 'Contrast your shortlist and find the courses and exams that lead there.' },
  { icon: Route, title: 'Follow your roadmap', text: 'Turn a decision into a plan with milestones and skills to build.' },
]

export function LandingHeader() {
  return (
    <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground">Features</a>
          <a href="#how" className="hover:text-foreground">How it works</a>
          <a href="#categories" className="hover:text-foreground">Careers</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/dashboard" className={`${btn.ghost} hidden sm:inline-flex`}>Dashboard</Link>
          <Link href="/onboarding" className={btn.primary}>Get started</Link>
        </div>
      </div>
    </header>
  )
}

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-2">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-semibold text-accent-foreground">
          <span className="size-1.5 rounded-full bg-cyan" aria-hidden="true" />
          For students aged 18–25 across India
        </span>
        <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
          Discover. Compare. <span className="text-accent-foreground">Decide.</span> Grow.
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          CareerNova AI connects your interests, abilities, academic background and budget with education and career
          pathways — so you can choose your next step with confidence.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/onboarding" className={`${btn.primary} h-12 px-6 text-base`}>
            Discover your career
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/careers" className={`${btn.outline} h-12 px-6 text-base`}>
            Browse careers
          </Link>
        </div>
        <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t pt-6">
          <div>
            <dt className="text-xs text-muted-foreground">Career fields</dt>
            <dd className="font-heading text-2xl font-bold">{CATEGORIES.length}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Sample careers</dt>
            <dd className="font-heading text-2xl font-bold">{CAREERS.length}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Sign-up needed</dt>
            <dd className="font-heading text-2xl font-bold">None</dd>
          </div>
        </dl>
      </div>
      <div className="relative">
        <div className="overflow-hidden rounded-3xl border bg-navy shadow-xl">
          <Image
            src="/images/hero-students.png"
            alt="Three university students planning their careers together around a laptop"
            width={1200}
            height={800}
            priority
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border bg-card p-4 shadow-lg sm:left-auto sm:right-6 sm:w-72">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Top match</p>
          <div className="mt-2 flex items-center justify-between">
            <p className="font-heading font-bold">Data Scientist</p>
            <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-accent-foreground">92% fit</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full w-[92%] rounded-full bg-cyan" />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Example match shown for illustration</p>
        </div>
      </div>
    </section>
  )
}

export function Intro() {
  return (
    <section className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center md:px-6 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-cyan">Why CareerNova</p>
        <p className="mt-4 text-balance font-heading text-2xl font-semibold leading-snug text-white md:text-3xl">
          Choosing a career shouldn&apos;t depend on guesswork or a single conversation. CareerNova brings discovery,
          comparison and planning into one calm, structured space.
        </p>
      </div>
    </section>
  )
}

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 md:px-6">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent-foreground">Features</p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">Everything you need to make a career decision</h2>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, text }) => (
          <article key={title} className="rounded-2xl border bg-card p-6 shadow-xs">
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-cyan">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 border-y bg-card">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent-foreground">How it works</p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">From curiosity to a clear plan</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full border-2 border-primary font-heading font-bold">
                  {i + 1}
                </span>
                <Icon className="size-5 text-accent-foreground" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 md:px-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-foreground">Explore by field</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">Eleven career categories</h2>
        </div>
        <Link href="/careers" className={btn.outline}>
          View all careers <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {CATEGORIES.map((cat) => {
          const Icon = CATEGORY_ICONS[cat]
          const count = CAREERS.filter((c) => c.category === cat).length
          return (
            <Link
              key={cat}
              href={`/careers?category=${encodeURIComponent(cat)}`}
              className="group flex items-center gap-3 rounded-2xl border bg-card p-4 transition-colors hover:border-primary/40"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-cyan">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold">{cat}</span>
                <span className="text-xs text-muted-foreground">{count} careers</span>
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 md:px-6">
      <div className="flex flex-col items-start gap-6 rounded-3xl bg-navy p-8 text-navy-foreground md:flex-row md:items-center md:justify-between md:p-12">
        <div>
          <h2 className="text-2xl font-bold text-white md:text-3xl">Ready to find your direction?</h2>
          <p className="mt-2 text-navy-foreground/75">It takes about three minutes. No account required.</p>
        </div>
        <Link href="/onboarding" className={cn(btn.primary, 'h-12 bg-cyan px-6 text-base text-navy hover:bg-cyan/90')}>
          Discover your career <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4 md:px-6">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A career discovery and decision-support prototype for Indian students. All career, cost and opportunity
            information is illustrative sample data — verify details with official sources.
          </p>
        </div>
        <nav aria-label="Product">
          <h2 className="text-sm font-semibold">Product</h2>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
            <li><Link href="/careers" className="hover:text-foreground">Explore careers</Link></li>
            <li><Link href="/compare" className="hover:text-foreground">Compare</Link></li>
            <li><Link href="/opportunities" className="hover:text-foreground">Opportunities</Link></li>
          </ul>
        </nav>
        <nav aria-label="Get started">
          <h2 className="text-sm font-semibold">Get started</h2>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
            <li><Link href="/onboarding" className="hover:text-foreground">Create profile</Link></li>
            <li><Link href="/assistant" className="hover:text-foreground">Ask the guide</Link></li>
            <li><Link href="/roadmap" className="hover:text-foreground">My roadmap</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted-foreground md:px-6">
          © {new Date().getFullYear()} CareerNova AI · University entrepreneurship project prototype
        </p>
      </div>
    </footer>
  )
}
