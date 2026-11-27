import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/shared'
import { AssistantChat } from '@/components/assistant/assistant-chat'

export const metadata: Metadata = { title: 'AI Assistant' }

export default function AssistantPage() {
  return (
    <>
      <PageHeader
        eyebrow="CareerNova guide"
        title="Ask about your next step"
        description="A scripted demonstration assistant that answers common career questions from our sample career library."
      />
      <AssistantChat />
    </>
  )
}
