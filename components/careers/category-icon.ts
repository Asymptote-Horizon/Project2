import {
  Briefcase,
  Cpu,
  FlaskConical,
  Landmark,
  Lightbulb,
  Palette,
  Rocket,
  Scale,
  Stethoscope,
  TrendingUp,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import type { CareerCategory } from '@/lib/types'

export const CATEGORY_ICONS: Record<CareerCategory, LucideIcon> = {
  Engineering: Wrench,
  Technology: Cpu,
  Healthcare: Stethoscope,
  Finance: TrendingUp,
  Business: Briefcase,
  Law: Scale,
  Design: Palette,
  Research: FlaskConical,
  Entrepreneurship: Rocket,
  'Government Services': Landmark,
  Vocational: Lightbulb,
}
