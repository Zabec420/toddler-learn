import type {
  ActivityStep,
  AgeBand,
  DaySession,
  Project,
  Skill,
  TrackId,
  WeekPlan,
} from '../types/curriculum'

export function step(
  doText: string,
  opts: Partial<Omit<ActivityStep, 'do'>> = {},
): ActivityStep {
  return { do: doText, ...opts }
}

export function day(
  weekId: string,
  dayIndex: number,
  title: string,
  durationMin: number,
  skills: Skill[],
  goal: string,
  steps: ActivityStep[],
): DaySession {
  return {
    id: `${weekId}-d${dayIndex}`,
    dayIndex,
    title,
    durationMin,
    skills,
    goal,
    steps,
    blocks: [
      {
        id: `${weekId}-d${dayIndex}-b1`,
        title,
        when: 'Focus',
        durationMin,
        kind: 'focus',
        skills,
        goal,
        steps,
      },
    ],
  }
}

export function project(
  weekId: string,
  index: number,
  title: string,
  durationMin: number,
  skills: Skill[],
  materials: string[],
  why: string,
  steps: ActivityStep[],
): Project {
  return {
    id: `${weekId}-p${index}`,
    title,
    durationMin,
    skills,
    materials,
    why,
    steps,
  }
}

export function week(
  id: string,
  track: TrackId,
  weekNumber: number,
  title: string,
  theme: string,
  ageBand: AgeBand,
  summary: string,
  days: DaySession[],
  projects: Project[],
): WeekPlan {
  return {
    id,
    track,
    weekNumber,
    title,
    theme,
    ageBand,
    summary,
    days,
    projects,
  }
}
