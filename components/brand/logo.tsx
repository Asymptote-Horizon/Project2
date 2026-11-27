import Link from 'next/link'
import { Compass } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  return (
    <Link href="/" className={cn('flex items-center gap-2.5', className)} aria-label="CareerNova AI home">
      <span
        className={cn(
          'flex size-9 items-center justify-center rounded-xl',
          tone === 'dark' ? 'bg-primary text-cyan' : 'bg-cyan text-navy',
        )}
      >
        <Compass className="size-5" aria-hidden="true" />
      </span>
      <span
        className={cn(
          'font-heading text-lg font-bold tracking-tight',
          tone === 'dark' ? 'text-foreground' : 'text-white',
        )}
      >
        CareerNova<span className="text-cyan"> AI</span>
      </span>
    </Link>
  )
}
