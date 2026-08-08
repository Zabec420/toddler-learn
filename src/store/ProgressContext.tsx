import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { TrackId } from '../types/curriculum'
import {
  computeStreak,
  exportProgressJson,
  isCompleted,
  loadProgress,
  saveProgress,
  type ProgressState,
} from './progress'

interface ProgressContextValue {
  state: ProgressState
  markComplete: (activityId: string, note?: string) => void
  unmarkComplete: (activityId: string) => void
  isDone: (activityId: string) => boolean
  setChildName: (name: string) => void
  setTrackAndWeek: (track: TrackId, weekId: string) => void
  setCurrentWeek: (weekId: string) => void
  addNote: (text: string) => void
  completeOnboarding: () => void
  acknowledgeDisclaimer: () => void
  resetProgress: () => void
  streak: number
  exportJson: () => string
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

function persist(next: ProgressState) {
  saveProgress(next)
  return next
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(() => loadProgress())

  const markComplete = useCallback((activityId: string, note?: string) => {
    setState((prev) => {
      if (prev.completions.some((c) => c.activityId === activityId)) {
        return prev
      }
      return persist({
        ...prev,
        completions: [
          ...prev.completions,
          {
            activityId,
            completedAt: new Date().toISOString(),
            note,
          },
        ],
      })
    })
  }, [])

  const unmarkComplete = useCallback((activityId: string) => {
    setState((prev) =>
      persist({
        ...prev,
        completions: prev.completions.filter((c) => c.activityId !== activityId),
      }),
    )
  }, [])

  const isDone = useCallback(
    (activityId: string) => isCompleted(state, activityId),
    [state],
  )

  const setChildName = useCallback((name: string) => {
    setState((prev) => persist({ ...prev, childName: name }))
  }, [])

  const setTrackAndWeek = useCallback((track: TrackId, weekId: string) => {
    setState((prev) =>
      persist({ ...prev, currentTrack: track, currentWeekId: weekId }),
    )
  }, [])

  const setCurrentWeek = useCallback((weekId: string) => {
    setState((prev) => persist({ ...prev, currentWeekId: weekId }))
  }, [])

  const addNote = useCallback((text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setState((prev) =>
      persist({
        ...prev,
        notes: [
          {
            id: `note-${Date.now()}`,
            text: trimmed,
            createdAt: new Date().toISOString(),
          },
          ...prev.notes,
        ],
      }),
    )
  }, [])

  const completeOnboarding = useCallback(() => {
    setState((prev) => persist({ ...prev, onboardingDone: true }))
  }, [])

  const acknowledgeDisclaimer = useCallback(() => {
    setState((prev) => persist({ ...prev, disclaimerSeen: true }))
  }, [])

  const resetProgress = useCallback(() => {
    setState(() =>
      persist({
        childName: '',
        currentTrack: 'foundations',
        currentWeekId: 'foundations-w01',
        completions: [],
        notes: [],
        onboardingDone: false,
        disclaimerSeen: false,
      }),
    )
  }, [])

  const streak = useMemo(() => computeStreak(state), [state])

  const exportJson = useCallback(() => exportProgressJson(state), [state])

  const value = useMemo(
    () => ({
      state,
      markComplete,
      unmarkComplete,
      isDone,
      setChildName,
      setTrackAndWeek,
      setCurrentWeek,
      addNote,
      completeOnboarding,
      acknowledgeDisclaimer,
      resetProgress,
      streak,
      exportJson,
    }),
    [
      state,
      markComplete,
      unmarkComplete,
      isDone,
      setChildName,
      setTrackAndWeek,
      setCurrentWeek,
      addNote,
      completeOnboarding,
      acknowledgeDisclaimer,
      resetProgress,
      streak,
      exportJson,
    ],
  )

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
