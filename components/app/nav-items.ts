import {
  Bot,
  Briefcase,
  Columns3,
  GraduationCap,
  LayoutDashboard,
  Route,
  UserRound,
} from 'lucide-react'

export const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/onboarding', label: 'My Profile', icon: UserRound },
  { href: '/careers', label: 'Explore Careers', icon: Briefcase },
  { href: '/compare', label: 'Compare', icon: Columns3 },
  { href: '/opportunities', label: 'Opportunities', icon: GraduationCap },
  { href: '/assistant', label: 'AI Assistant', icon: Bot },
  { href: '/roadmap', label: 'My Roadmap', icon: Route },
] as const
