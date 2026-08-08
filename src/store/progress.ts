import type { TrackId } from '../types/curriculum'

const STORAGE_KEY = 'toddler-learn-progress-v1'

export interface CompletionRecord {
  activityId: string
  completedAt: string
  note?: string
}

export interface ProgressState {
  childName: string
  currentTrack: TrackId
  currentWeekId: string
  completions: CompletionRecord[]
  notes: { id: string; text: string; createdAt: string }[]
  onboardingDone: boolean
  disclaimerSeen: boolean
}

export const DEFAULT_PROGRESS: ProgressState = {
  childName: '',
  currentTrack: 'foundations',
  currentWeekId: 'foundations-w01',
  completions: [],
  notes: [],
  onboardingDone: false,
  disclaimerSeen: false,
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_PROGRESS }
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return { ...DEFAULT_PROGRESS, ...parsed }
  } catch {
    return { ...DEFAULT_PROGRESS }
  }
}

export function saveProgress(state: ProgressState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function isCompleted(
  state: ProgressState,
  activityId: string,
): boolean {
  return state.completions.some((c) => c.activityId === activityId)
}

export function completionDates(state: ProgressState): string[] {
  return [
    ...new Set(
      state.completions.map((c) => c.completedAt.slice(0, 10)),
    ),
  ].sort()
}

export function computeStreak(state: ProgressState): number {
  const days = new Set(
    state.completions.map((c) => c.completedAt.slice(0, 10)),
  )
  if (days.size === 0) return 0

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  let streak = 0
  const cursor = new Date(today)

  // Allow yesterday as start if today not done yet
  const todayKey = today.toISOString().slice(0, 10)
  if (!days.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1)
  }

  while (true) {
    const key = cursor.toISOString().slice(0, 10)
    if (!days.has(key)) break
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export function exportProgressJson(state: ProgressState): string {
  return JSON.stringify(state, null, 2)
}
