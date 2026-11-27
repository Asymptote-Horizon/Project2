'use client'

import { useSyncExternalStore } from 'react'
import type { Activity, StudentProfile } from '@/lib/types'

const STORAGE_KEY = 'careernova:v1'
export const MAX_COMPARE = 3

export interface CustomMilestone {
  id: string
  careerId: string
  label: string
  phase: 'short' | 'long'
}

export interface AppState {
  profile: StudentProfile | null
  savedCareers: string[]
  compare: string[]
  roadmapDone: string[]
  roadmapCareer: string | null
  customMilestones: CustomMilestone[]
  activity: Activity[]
}

const DEFAULT_STATE: AppState = {
  profile: null,
  savedCareers: [],
  compare: [],
  roadmapDone: [],
  roadmapCareer: null,
  customMilestones: [],
  activity: [],
}

let state: AppState = DEFAULT_STATE
let loaded = false
const listeners = new Set<() => void>()

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) state = { ...DEFAULT_STATE, ...JSON.parse(raw) }
  } catch {
    state = DEFAULT_STATE
  }
}

function setState(updater: (s: AppState) => AppState) {
  load()
  state = updater(state)
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Storage may be unavailable (private mode); keep in-memory state.
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      loaded = false
      load()
      listener()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

function getSnapshot() {
  load()
  return state
}

function getServerSnapshot() {
  return DEFAULT_STATE
}

export function useAppState() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

const noopSubscribe = () => () => {}
export function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )
}

function withActivity(s: AppState, text: string): Activity[] {
  const entry: Activity = { id: crypto.randomUUID(), text, ts: Date.now() }
  return [entry, ...s.activity].slice(0, 20)
}

export const actions = {
  saveProfile(profile: StudentProfile) {
    setState((s) => ({
      ...s,
      profile,
      activity: withActivity(s, s.profile ? 'Updated your student profile' : 'Completed the onboarding questionnaire'),
    }))
  },
  toggleSaved(id: string, title: string) {
    setState((s) => {
      const isSaved = s.savedCareers.includes(id)
      return {
        ...s,
        savedCareers: isSaved ? s.savedCareers.filter((c) => c !== id) : [...s.savedCareers, id],
        activity: withActivity(s, isSaved ? `Removed ${title} from saved pathways` : `Saved ${title} as a pathway`),
      }
    })
  },
  toggleCompare(id: string, title: string): boolean {
    let ok = true
    setState((s) => {
      const inList = s.compare.includes(id)
      if (!inList && s.compare.length >= MAX_COMPARE) {
        ok = false
        return s
      }
      return {
        ...s,
        compare: inList ? s.compare.filter((c) => c !== id) : [...s.compare, id],
        activity: inList ? s.activity : withActivity(s, `Added ${title} to comparison`),
      }
    })
    return ok
  },
  setCompare(ids: string[]) {
    setState((s) => ({ ...s, compare: ids.slice(0, MAX_COMPARE) }))
  },
  toggleMilestone(id: string, label: string) {
    setState((s) => {
      const done = s.roadmapDone.includes(id)
      return {
        ...s,
        roadmapDone: done ? s.roadmapDone.filter((m) => m !== id) : [...s.roadmapDone, id],
        activity: done ? s.activity : withActivity(s, `Completed roadmap step: ${label}`),
      }
    })
  },
  setRoadmapCareer(id: string) {
    setState((s) => ({ ...s, roadmapCareer: id }))
  },
  addMilestone(careerId: string, label: string, phase: 'short' | 'long') {
    setState((s) => ({
      ...s,
      customMilestones: [...s.customMilestones, { id: `custom:${crypto.randomUUID()}`, careerId, label, phase }],
      activity: withActivity(s, `Added a roadmap milestone: ${label}`),
    }))
  },
  removeMilestone(id: string) {
    setState((s) => ({
      ...s,
      customMilestones: s.customMilestones.filter((m) => m.id !== id),
      roadmapDone: s.roadmapDone.filter((m) => m !== id),
    }))
  },
  logActivity(text: string) {
    setState((s) => ({ ...s, activity: withActivity(s, text) }))
  },
  reset() {
    setState(() => DEFAULT_STATE)
  },
}
