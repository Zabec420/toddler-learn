import type { WeekPlan, TrackId } from '../../types/curriculum'
import { foundationsWeeks } from './foundations'
import { earlyWordsWeeks } from './earlyWords'
import { buildingLanguageWeeks } from './buildingLanguage'
import { expandingWeeks } from './expanding'

export const allWeeks: WeekPlan[] = [
  ...foundationsWeeks,
  ...earlyWordsWeeks,
  ...buildingLanguageWeeks,
  ...expandingWeeks,
]

export function getWeeksForTrack(track: TrackId): WeekPlan[] {
  return allWeeks.filter((w) => w.track === track)
}

export function getWeekById(id: string): WeekPlan | undefined {
  return allWeeks.find((w) => w.id === id)
}

export function getDayById(dayId: string) {
  for (const week of allWeeks) {
    const found = week.days.find((d) => d.id === dayId)
    if (found) return { week, day: found }
  }
  return undefined
}

export function getProjectById(projectId: string) {
  for (const week of allWeeks) {
    const found = week.projects.find((p) => p.id === projectId)
    if (found) return { week, project: found }
  }
  return undefined
}

export function getNextWeek(currentWeekId: string): WeekPlan | undefined {
  const current = getWeekById(currentWeekId)
  if (!current) return undefined
  const trackWeeks = getWeeksForTrack(current.track)
  const idx = trackWeeks.findIndex((w) => w.id === currentWeekId)
  if (idx < 0 || idx >= trackWeeks.length - 1) return undefined
  return trackWeeks[idx + 1]
}

export function getFirstWeekForTrack(track: TrackId): WeekPlan | undefined {
  return getWeeksForTrack(track)[0]
}
