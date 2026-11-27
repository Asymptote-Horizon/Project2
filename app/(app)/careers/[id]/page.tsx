import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, BookOpen, Briefcase, Clock, GraduationCap, PenLine, Route, Sparkles, TrendingUp, Wallet } from 'lucide-react'
import { btn, Card, SampleDataNote, Tag } from '@/components/app/shared'
import { CareerActions } from '@/components/careers/career-actions'
import { CareerCard } from '@/components/careers/career-card'
import { CATEGORY_ICONS } from '@/components/careers/category-icon'
import { CareerMatchPanel } from '@/components/careers/match-breakdown'
import { getCareerDetails } from '@/lib/data/career-details'
import { CAREERS, getCareer } from '@/lib/data/careers'
import { OPPORTUNITIES } from '@/lib/data/opportunities'
import { COST_LABEL } from '@/lib/recommend'

export function generateStaticParams() {
  return CAREERS.map((c) => ({ id: c.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const career = getCareer(id)
  return { title: career?.title ?? 'Career', description: career?.summary }
}

export default async function CareerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const career = getCareer(id)
  if (!career) notFound()

  const Icon = CATEGORY_ICONS[career.category]
  const details = getCareerDetails(career)
  const related = CAREERS.filter((c) => c.category === career.category && c.id !== career.id).slice(0, 3)
  const pathways = OPPORTUNITIES.filter((o) => o.categories.includes(career.category)).slice(0, 6)

  const facts = [
    { icon: Clock, label: 'Education duration', value: career.duration },
    { icon: Wallet, label: 'Indicative cost (illustrative)', value: `${COST_LABEL[career.costLevel]} · ${details.indicativeCost}` },
    { icon: GraduationCap, label: 'Academic streams', value: career.streams.join(', ') },
  ]

  return (
    <div className="flex flex-col gap-8">
      <Link href="/careers" className={`${btn.ghost} -ml-3 w-fit`}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        All careers
      </Link>

      <section className="overflow-hidden rounded-3xl bg-navy p-6 text-navy-foreground md:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
              <Icon className="size-3.5 text-cyan" aria-hidden="true" />
              {career.category}
            </span>
            <h1 className="text-3xl font-bold text-white md:text-5xl">{career.title}</h1>
            <p className="mt-3 text-pretty leading-relaxed text-navy-foreground/80 md:text-lg">{career.summary}</p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="rounded-xl bg-white p-2 text-foreground">
              <CareerActions career={career} size="md" />
            </div>
            <Link href={`/roadmap?career=${career.id}`} className={`${btn.primary} bg-cyan text-navy hover:bg-cyan/90`}>
              <Route className="size-4" aria-hidden="true" />
              Build my roadmap
            </Link>
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        {facts.map(({ icon: FIcon, label, value }) => (
          <Card key={label} className="p-5">
            <FIcon className="size-5 text-accent-foreground" aria-hidden="true" />
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
            <p className="mt-1 text-sm font-medium leading-relaxed">{value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="text-lg font-semibold">Overview</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{details.overview}</p>

          <h2 className="mt-8 flex items-center gap-2 text-lg font-semibold">
            <Route className="size-5 text-accent-foreground" aria-hidden="true" /> Education routes
          </h2>
          <ol className="mt-4 flex flex-col gap-3">
            {details.educationRoutes.map((r, i) => (
              <li key={r} className="flex items-start gap-3 text-sm leading-relaxed">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold">
                  {String.fromCharCode(65 + i)}
                </span>
                {r}
              </li>
            ))}
          </ol>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <GraduationCap className="size-5 text-accent-foreground" aria-hidden="true" /> Courses
              </h2>
              <ul className="mt-3 flex flex-col gap-2">
                {details.courses.map((c) => (
                  <li key={c} className="flex gap-2 text-sm">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <PenLine className="size-5 text-accent-foreground" aria-hidden="true" /> Entrance examinations
              </h2>
              <ul className="mt-3 flex flex-col gap-2">
                {details.entranceExams.map((e) => (
                  <li key={e} className="flex gap-2 text-sm">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                    {e}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-muted-foreground">Check official exam websites for eligibility and dates.</p>
            </div>
          </div>

          <h2 className="mt-8 flex items-center gap-2 text-lg font-semibold">
            <BookOpen className="size-5 text-accent-foreground" aria-hidden="true" /> Typical qualifications
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {career.qualifications.map((q) => (
              <li key={q} className="flex gap-3 text-sm leading-relaxed">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                {q}
              </li>
            ))}
          </ul>
          <h2 className="mt-8 flex items-center gap-2 text-lg font-semibold">
            <Briefcase className="size-5 text-accent-foreground" aria-hidden="true" /> Potential opportunities
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {career.opportunities.map((o) => (
              <Tag key={o}>{o}</Tag>
            ))}
          </div>
          <h2 className="mt-8 flex items-center gap-2 text-lg font-semibold">
            <Sparkles className="size-5 text-accent-foreground" aria-hidden="true" /> First steps you can take
          </h2>
          <ol className="mt-4 flex flex-col gap-3">
            {career.firstSteps.map((s, i) => (
              <li key={s} className="flex items-start gap-3 text-sm leading-relaxed">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </Card>
        <div className="flex flex-col gap-6">
          <CareerMatchPanel careerId={career.id} />
          <Card>
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <TrendingUp className="size-5 text-accent-foreground" aria-hidden="true" /> Growth prospects
            </h2>
            <p className="mt-3">
              <Tag tone="accent">{details.growth} outlook</Tag>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{details.growthNote}</p>
          </Card>
          <Card>
            <h2 className="text-lg font-semibold">Skills to build</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {career.skills.map((s) => (
                <Tag key={s} tone="accent">
                  {s}
                </Tag>
              ))}
            </div>
            <h3 className="mt-6 text-sm font-semibold">Helpful subjects</h3>
            <p className="mt-1 text-sm text-muted-foreground">{career.subjects.join(', ')}</p>
          </Card>
          <Card>
            <h2 className="text-lg font-semibold">Related pathways</h2>
            <ul className="mt-4 flex flex-col divide-y">
              {pathways.map((o) => (
                <li key={o.id} className="py-2.5 text-sm">
                  <p className="font-medium">{o.title}</p>
                  <p className="text-xs text-muted-foreground">{o.type}</p>
                </li>
              ))}
            </ul>
            <Link href="/opportunities" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
              Explore opportunities →
            </Link>
          </Card>
        </div>
      </div>

      <SampleDataNote />

      {related.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold">More in {career.category}</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {related.map((c) => (
              <CareerCard key={c.id} career={c} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
