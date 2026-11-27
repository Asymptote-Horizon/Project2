import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/shared'
import { OnboardingForm } from '@/components/onboarding/onboarding-form'

export const metadata: Metadata = { title: 'My Profile' }

export default function OnboardingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Student questionnaire"
        title="Tell us about yourself"
        description="Four short steps help CareerNova match careers to your interests, strengths and budget. Your answers stay on this device."
      />
      <OnboardingForm />
    </>
  )
}
