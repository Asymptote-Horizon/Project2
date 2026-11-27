'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { NAV_ITEMS } from '@/components/app/nav-items'
import { useAppState } from '@/lib/store'
import { cn } from '@/lib/utils'

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const { compare, savedCareers } = useAppState()

  return (
    <nav aria-label="Main" className="flex flex-col gap-1">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`)
        const badge = href === '/compare' ? compare.length : href === '/careers' ? savedCareers.length : 0
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              active
                ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                : 'text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground',
            )}
          >
            <Icon className={cn('size-4', active ? 'text-cyan' : 'opacity-80')} aria-hidden="true" />
            <span className="flex-1">{label}</span>
            {badge > 0 && (
              <span className="rounded-full bg-cyan/15 px-2 py-0.5 text-xs font-semibold text-cyan">{badge}</span>
            )}
          </Link>
        )
      })}
    </nav>
  )
}

function SidebarFooter() {
  const { profile } = useAppState()
  return (
    <div className="rounded-xl border border-sidebar-border bg-sidebar-accent/40 p-4">
      {profile ? (
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-cyan font-heading text-sm font-bold text-navy">
            {profile.name.charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{profile.name}</p>
            <p className="truncate text-xs text-sidebar-foreground">{profile.stream}</p>
          </div>
        </div>
      ) : (
        <div>
          <p className="text-sm font-semibold text-white">Personalise CareerNova</p>
          <p className="mt-1 text-xs leading-relaxed text-sidebar-foreground">
            Complete your profile to unlock tailored recommendations.
          </p>
          <Link href="/onboarding" className="mt-3 inline-block text-xs font-semibold text-cyan hover:underline">
            Start onboarding →
          </Link>
        </div>
      )}
    </div>
  )
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-dvh bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col gap-8 bg-sidebar px-4 py-6 lg:flex">
        <Logo tone="light" className="px-2" />
        <div className="flex-1">
          <NavLinks />
        </div>
        <SidebarFooter />
      </aside>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button
            type="button"
            className="absolute inset-0 bg-navy/60"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div className="relative flex h-full w-72 flex-col gap-8 bg-sidebar px-4 py-6">
            <div className="flex items-center justify-between">
              <Logo tone="light" className="px-2" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-2 text-sidebar-foreground hover:bg-sidebar-accent"
                aria-label="Close menu"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1">
              <NavLinks onNavigate={() => setOpen(false)} />
            </div>
            <SidebarFooter />
          </div>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/85 px-4 backdrop-blur md:px-8">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-md p-2 text-foreground hover:bg-muted lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </button>
          <div className="lg:hidden">
            <Logo />
          </div>
          <p className="hidden text-sm text-muted-foreground lg:block">
            Discover. Compare. Decide. <span className="font-semibold text-foreground">Grow.</span>
          </p>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground sm:inline-block">
              Prototype · Illustrative sample data
            </span>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8">{children}</main>
      </div>
    </div>
  )
}
