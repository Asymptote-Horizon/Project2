'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Info, RotateCcw, SendHorizontal, Sparkles } from 'lucide-react'
import { respond, SUGGESTED_QUESTIONS, type AssistantReply } from '@/lib/assistant'
import { getCareer } from '@/lib/data/careers'
import { actions, useAppState } from '@/lib/store'
import { cn } from '@/lib/utils'

type Message = { id: string; role: 'user'; text: string } | { id: string; role: 'assistant'; reply: AssistantReply }

const WELCOME: Message = {
  id: 'welcome',
  role: 'assistant',
  reply: {
    intro:
      'Hello! I am the CareerNova guide. Ask me about careers, streams, entrance exams, scholarships or studying abroad, and I will answer from our sample career library.',
  },
}

export function AssistantChat() {
  const { profile } = useAppState()
  const [messages, setMessages] = useState<Message[]>([WELCOME])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, thinking])

  function ask(text: string) {
    const question = text.trim()
    if (!question || thinking) return
    setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'user', text: question }])
    setInput('')
    setThinking(true)
    window.setTimeout(() => {
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'assistant', reply: respond(question, profile) }])
      setThinking(false)
    }, 450)
    actions.logActivity(`Asked the assistant: “${question.slice(0, 48)}${question.length > 48 ? '…' : ''}”`)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <section
        aria-label="Conversation"
        className="flex h-[calc(100dvh-14rem)] min-h-[520px] flex-col overflow-hidden rounded-2xl border bg-card shadow-xs"
      >
        <div className="flex items-center justify-between border-b px-5 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-cyan">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold">CareerNova Guide</p>
              <p className="text-xs text-muted-foreground">Scripted demo · answers from sample data</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMessages([WELCOME])}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Clear
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6" aria-live="polite">
          <div className="flex flex-col gap-5">
            {messages.map((m) =>
              m.role === 'user' ? (
                <div key={m.id} className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                  {m.text}
                </div>
              ) : (
                <ReplyBubble key={m.id} reply={m.reply} />
              ),
            )}
            {thinking && (
              <div className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-md bg-muted px-4 py-3" aria-label="Assistant is typing">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="size-1.5 animate-bounce rounded-full bg-muted-foreground"
                    style={{ animationDelay: `${i * 120}ms` }}
                  />
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            ask(input)
          }}
          className="flex items-end gap-2 border-t p-3"
        >
          <label htmlFor="assistant-input" className="sr-only">
            Ask a career question
          </label>
          <textarea
            id="assistant-input"
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                if (e.nativeEvent.isComposing || e.keyCode === 229) return
                e.preventDefault()
                ask(input)
              }
            }}
            placeholder="Ask about a career, stream, exam or scholarship…"
            className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border bg-background px-4 py-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
          />
          <button
            type="submit"
            disabled={!input.trim() || thinking}
            className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
            aria-label="Send question"
          >
            <SendHorizontal className="size-4" />
          </button>
        </form>
      </section>

      <aside className="flex flex-col gap-4">
        <div className="rounded-2xl border bg-card p-5">
          <h2 className="text-sm font-semibold">Suggested questions</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {SUGGESTED_QUESTIONS.map((q) => (
              <li key={q}>
                <button
                  type="button"
                  onClick={() => ask(q)}
                  className="w-full rounded-lg border bg-background px-3 py-2 text-left text-sm transition-colors hover:border-primary/40 hover:bg-accent/40"
                >
                  {q}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex gap-3 rounded-2xl border bg-accent/40 p-4 text-xs leading-relaxed text-accent-foreground">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>
            This assistant is a rule-based demonstration. It does not use a live AI model and only draws on CareerNova&apos;s
            illustrative sample data.
          </p>
        </div>
      </aside>
    </div>
  )
}

function ReplyBubble({ reply }: { reply: AssistantReply }) {
  const careers = (reply.careers ?? []).map(getCareer).filter(Boolean)
  return (
    <div className="max-w-[92%] rounded-2xl rounded-bl-md bg-muted px-4 py-3 text-sm leading-relaxed">
      <p>{reply.intro}</p>
      {reply.bullets && (
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {reply.bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
      {careers.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {careers.map((c) => (
            <Link
              key={c!.id}
              href={`/careers/${c!.id}`}
              className="rounded-full border bg-card px-2.5 py-1 text-xs font-medium hover:border-primary/40"
            >
              {c!.title}
            </Link>
          ))}
        </div>
      )}
      {reply.links && (
        <div className={cn('mt-3 flex flex-wrap gap-3 border-t pt-3')}>
          {reply.links.map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
              {l.label}
              <ArrowRight className="size-3" aria-hidden="true" />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
