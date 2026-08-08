import type { WeekPlan, TrackId, DayBlock, DaySession } from '../../types/curriculum'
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

export function getBlockById(blockId: string):
  | { week: WeekPlan; day: DaySession; block: DayBlock }
  | undefined {
  for (const week of allWeeks) {
    for (const day of week.days) {
      const block = day.blocks?.find((b) => b.id === blockId)
      if (block) return { week, day, block }
    }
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

export function dayBlocksDone(
  day: DaySession,
  isDone: (id: string) => boolean,
): { done: number; total: number; minutesDone: number; minutesTotal: number } {
  const blocks = day.blocks ?? []
  const total = blocks.length || 1
  const done = blocks.length
    ? blocks.filter((b) => isDone(b.id)).length
    : isDone(day.id)
      ? 1
      : 0
  const minutesTotal =
    day.durationMin ||
    blocks.reduce((s, b) => s + b.durationMin, 0) ||
    0
  const minutesDone = blocks.length
    ? blocks.filter((b) => isDone(b.id)).reduce((s, b) => s + b.durationMin, 0)
    : isDone(day.id)
      ? minutesTotal
      : 0
  return { done, total, minutesDone, minutesTotal }
}

export function isDayComplete(
  day: DaySession,
  isDone: (id: string) => boolean,
): boolean {
  if (day.blocks?.length) return day.blocks.every((b) => isDone(b.id))
  return isDone(day.id)
}
