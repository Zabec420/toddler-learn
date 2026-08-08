export type Skill =
  | 'imitation'
  | 'gestures'
  | 'requesting'
  | 'sounds'
  | 'words'
  | 'play'
  | 'listening'
  | 'jointAttention'

export type TrackId =
  | 'foundations'
  | 'early-words'
  | 'building-language'
  | 'expanding'

export type AgeBand = '18-24' | '24-30' | '30-36' | '36-48'

export type BlockKind = 'focus' | 'play' | 'routine' | 'micro'

export interface ActivityStep {
  do: string
  say?: string
  wait?: string
  celebrate?: string
  success?: string
}

export interface DayBlock {
  id: string
  title: string
  /** When to fit this in the day, e.g. Morning Focus, Snack Time */
  when: string
  durationMin: number
  kind: BlockKind
  skills: Skill[]
  goal: string
  steps: ActivityStep[]
}

export interface DaySession {
  id: string
  dayIndex: number
  title: string
  /** Total planned practice minutes across all blocks (~60) */
  durationMin: number
  skills: Skill[]
  goal: string
  /** Focus-block steps (same as blocks[0].steps) for simple fallbacks */
  steps: ActivityStep[]
  blocks: DayBlock[]
}

export interface Project {
  id: string
  title: string
  durationMin: number
  skills: Skill[]
  materials: string[]
  why: string
  steps: ActivityStep[]
}

export interface WeekPlan {
  id: string
  track: TrackId
  weekNumber: number
  title: string
  theme: string
  ageBand: AgeBand
  summary: string
  days: DaySession[]
  projects: Project[]
}

export interface TrackMeta {
  id: TrackId
  title: string
  ageBand: AgeBand
  ageLabel: string
  description: string
}

export const SKILL_LABELS: Record<Skill, string> = {
  imitation: 'Imitation',
  gestures: 'Gestures',
  requesting: 'Requesting',
  sounds: 'Sounds',
  words: 'Words',
  play: 'Play',
  listening: 'Listening',
  jointAttention: 'Joint Attention',
}

export const BLOCK_KIND_LABELS: Record<BlockKind, string> = {
  focus: 'Focus',
  play: 'Play Lab',
  routine: 'Routine',
  micro: 'Micro Moments',
}

export const TRACKS: TrackMeta[] = [
  {
    id: 'foundations',
    title: 'Foundations',
    ageBand: '18-24',
    ageLabel: '18-24 Months',
    description:
      'Imitation, gestures, joint attention, and early requesting before words.',
  },
  {
    id: 'early-words',
    title: 'Early Words',
    ageBand: '24-30',
    ageLabel: '24-30 Months',
    description: 'First meaningful words, choices, and simple directions.',
  },
  {
    id: 'building-language',
    title: 'Building Language',
    ageBand: '30-36',
    ageLabel: '30-36 Months',
    description: 'Combining words, pretend play language, longer turn-taking.',
  },
  {
    id: 'expanding',
    title: 'Expanding',
    ageBand: '36-48',
    ageLabel: '3-4 Years',
    description: 'Stories, categories, questions, and richer conversation.',
  },
]
