'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CircleAlert } from 'lucide-react'
import { btn } from '@/components/app/shared'
import {
  BUDGETS,
  EDUCATION_LEVELS,
  ENVIRONMENTS,
  INTERESTS,
  SKILLS,
  STREAMS,
  SUBJECTS,
  VALUES,
} from '@/lib/data/options'
import { actions, useAppState, useHydrated } from '@/lib/store'
import type { Budget, StudentProfile } from '@/lib/types'
import { cn } from '@/lib/utils'

type Draft = Omit<StudentProfile, 'age' | 'createdAt'> & { age: string }
type Errors = Partial<Record<keyof Draft, string>>

const STEPS = [
  { title: 'About you', hint: 'Basic details' },
  { title: 'Education', hint: 'Level and stream' },
  { title: 'Strengths', hint: 'Subjects, skills, interests' },
  { title: 'Preferences', hint: 'Environment, values, budget' },
]

const EMPTY: Draft = {
  name: '',
  age: '',
  location: '',
  educationLevel: '',
  stream: '',
  subjects: [],
  skills: [],
  interests: [],
  environment: '',
  values: [],
  budget: 'medium',
}

function validate(step: number, d: Draft): Errors {
  const e: Errors = {}
  if (step === 0) {
    if (d.name.trim().length < 2) e.name = 'Please enter your name (at least 2 characters).'
    const age = Number(d.age)
    if (!d.age || !Number.isInteger(age) || age < 15 || age > 35) e.age = 'Enter a whole-number age between 15 and 35.'
    if (d.location.trim().length < 2) e.location = 'Please enter your city or state.'
  }
  if (step === 1) {
    if (!d.educationLevel) e.educationLevel = 'Select your current education level.'
    if (!d.stream) e.stream = 'Select your academic stream.'
  }
  if (step === 2) {
    if (!d.subjects.length) e.subjects = 'Pick at least one favourite subject.'
    if (!d.skills.length) e.skills = 'Pick at least one skill.'
    if (!d.interests.length) e.interests = 'Pick at least one interest.'
  }
  if (step === 3) {
    if (!d.environment) e.environment = 'Choose a preferred working environment.'
    if (!d.values.length) e.values = 'Pick at least one career priority.'
  }
  return e
}

export function OnboardingForm() {
  const hydrated = useHydrated()
  const { profile } = useAppState()
  if (!hydrated) return <div className="h-[520px] animate-pulse rounded-2xl bg-muted" aria-hidden="true" />
  return <FormInner initial={profile ? { ...profile, age: String(profile.age) } : EMPTY} editing={Boolean(profile)} existingCreatedAt={profile?.createdAt} />
}

function FormInner({ initial, editing, existingCreatedAt }: { initial: Draft; editing: boolean; existingCreatedAt?: string }) {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState<Draft>(initial)
  const [errors, setErrors] = useState<Errors>({})

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }
  const toggle = (key: 'subjects' | 'skills' | 'interests' | 'values', value: string, max = 5) => {
    const list = draft[key]
    if (list.includes(value)) set(key, list.filter((v) => v !== value))
    else if (list.length < max) set(key, [...list, value])
  }

  function next() {
    const e = validate(step, draft)
    setErrors(e)
    if (Object.keys(e).length) return
    if (step < STEPS.length - 1) {
      setStep(step + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    actions.saveProfile({
      ...draft,
      name: draft.name.trim(),
      location: draft.location.trim(),
      age: Number(draft.age),
      createdAt: existingCreatedAt ?? new Date().toISOString(),
    })
    router.push('/dashboard')
  }

  const errorCount = Object.values(errors).filter(Boolean).length

  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <ol className="flex gap-2 overflow-x-auto lg:flex-col" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li
            key={s.title}
            aria-current={i === step ? 'step' : undefined}
            className={cn(
              'flex min-w-44 items-center gap-3 rounded-xl border p-3 lg:min-w-0',
              i === step ? 'border-primary bg-card shadow-xs' : 'border-transparent',
            )}
          >
            <span
              className={cn(
                'flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold',
                i < step ? 'bg-cyan text-navy' : i === step ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
              )}
            >
              {i < step ? <Check className="size-4" aria-hidden="true" /> : i + 1}
            </span>
            <span>
              <span className="block text-sm font-semibold">{s.title}</span>
              <span className="block text-xs text-muted-foreground">{s.hint}</span>
            </span>
          </li>
        ))}
      </ol>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          next()
        }}
        className="rounded-2xl border bg-card p-5 shadow-xs md:p-8"
      >
        <h2 className="text-xl font-bold">{STEPS[step].title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Step {step + 1} of {STEPS.length}
        </p>

        {errorCount > 0 && (
          <div role="alert" className="mt-5 flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
            Please fix {errorCount} {errorCount === 1 ? 'field' : 'fields'} to continue.
          </div>
        )}

        <div className="mt-6 flex flex-col gap-6">
          {step === 0 && (
            <>
              <TextField id="name" label="Full name" value={draft.name} onChange={(v) => set('name', v)} error={errors.name} autoComplete="name" placeholder="e.g. Ananya Sharma" />
              <div className="grid gap-6 sm:grid-cols-2">
                <TextField id="age" label="Age" type="number" inputMode="numeric" value={draft.age} onChange={(v) => set('age', v)} error={errors.age} placeholder="e.g. 19" />
                <TextField id="location" label="City / State" value={draft.location} onChange={(v) => set('location', v)} error={errors.location} autoComplete="address-level2" placeholder="e.g. Pune, Maharashtra" />
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <ChoiceGroup label="Current education level" options={EDUCATION_LEVELS} selected={[draft.educationLevel]} onSelect={(v) => set('educationLevel', v)} error={errors.educationLevel} />
              <ChoiceGroup label="Academic stream" options={STREAMS} selected={[draft.stream]} onSelect={(v) => set('stream', v)} error={errors.stream} />
            </>
          )}
          {step === 2 && (
            <>
              <ChoiceGroup label="Favourite subjects" hint="Choose up to 5" multi options={SUBJECTS} selected={draft.subjects} onSelect={(v) => toggle('subjects', v)} error={errors.subjects} />
              <ChoiceGroup label="Skills you are confident in" hint="Choose up to 5" multi options={SKILLS} selected={draft.skills} onSelect={(v) => toggle('skills', v)} error={errors.skills} />
              <ChoiceGroup label="What interests you?" hint="Choose up to 5" multi options={INTERESTS} selected={draft.interests} onSelect={(v) => toggle('interests', v)} error={errors.interests} />
            </>
          )}
          {step === 3 && (
            <>
              <ChoiceGroup label="Preferred working environment" options={ENVIRONMENTS} selected={[draft.environment]} onSelect={(v) => set('environment', v)} error={errors.environment} />
              <ChoiceGroup label="What matters most in your career?" hint="Choose up to 3" multi options={VALUES} selected={draft.values} onSelect={(v) => toggle('values', v, 3)} error={errors.values} />
              <fieldset>
                <legend className="text-sm font-semibold">Education budget</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {BUDGETS.map((b) => (
                    <label
                      key={b.value}
                      className={cn(
                        'cursor-pointer rounded-xl border p-4 transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40',
                        draft.budget === b.value ? 'border-primary bg-accent/40' : 'hover:bg-muted/60',
                      )}
                    >
                      <input
                        type="radio"
                        name="budget"
                        value={b.value}
                        checked={draft.budget === b.value}
                        onChange={() => set('budget', b.value as Budget)}
                        className="sr-only"
                      />
                      <span className="block text-sm font-semibold">{b.label}</span>
                      <span className="mt-1 block text-xs text-muted-foreground">{b.hint}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </>
          )}
        </div>

        <div className="mt-8 flex items-center justify-between border-t pt-6">
          <button type="button" onClick={() => setStep(step - 1)} disabled={step === 0} className={btn.outline}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back
          </button>
          <button type="submit" className={btn.primary}>
            {step === STEPS.length - 1 ? (editing ? 'Update profile' : 'Save profile') : 'Continue'}
            {step === STEPS.length - 1 ? <Check className="size-4" aria-hidden="true" /> : <ArrowRight className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </form>
    </div>
  )
}

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  ...rest
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'id'>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          'h-11 rounded-xl border bg-background px-3.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40',
          error && 'border-destructive',
        )}
        {...rest}
      />
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

function ChoiceGroup({
  label,
  hint,
  options,
  selected,
  onSelect,
  multi,
  error,
}: {
  label: string
  hint?: string
  options: string[]
  selected: string[]
  onSelect: (v: string) => void
  multi?: boolean
  error?: string
}) {
  return (
    <fieldset>
      <legend className="flex w-full items-baseline justify-between text-sm font-semibold">
        {label}
        {hint && <span className="text-xs font-normal text-muted-foreground">{hint}</span>}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const active = selected.includes(o)
          return (
            <button
              key={o}
              type="button"
              role={multi ? 'checkbox' : 'radio'}
              aria-checked={active}
              onClick={() => onSelect(o)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm transition-colors',
                active ? 'border-primary bg-primary text-primary-foreground' : 'bg-background hover:border-primary/40',
              )}
            >
              {active && <Check className="size-3.5 text-cyan" aria-hidden="true" />}
              {o}
            </button>
          )
        })}
      </div>
      {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
    </fieldset>
  )
}
