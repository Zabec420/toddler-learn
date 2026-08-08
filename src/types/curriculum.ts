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

export interface ActivityStep {
  do: string
  say?: string
  wait?: string
  celebrate?: string
  success?: string
}

export interface DaySession {
  id: string
  dayIndex: number
  title: string
  durationMin: number
  skills: Skill[]
  goal: string
  steps: ActivityStep[]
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

export const TRACKS: TrackMeta[] = [
  {
    id: 'foundations',
    title: 'Foundations',
    ageBand: '18-24',
    ageLabel: '18–24 Months',
    description:
      'Imitation, gestures, joint attention, and early requesting — before words.',
  },
  {
    id: 'early-words',
    title: 'Early Words',
    ageBand: '24-30',
    ageLabel: '24–30 Months',
    description: 'First meaningful words, choices, and simple directions.',
  },
  {
    id: 'building-language',
    title: 'Building Language',
    ageBand: '30-36',
    ageLabel: '30–36 Months',
    description: 'Combining words, pretend play language, longer turn-taking.',
  },
  {
    id: 'expanding',
    title: 'Expanding',
    ageBand: '36-48',
    ageLabel: '3–4 Years',
    description: 'Stories, categories, questions, and richer conversation.',
  },
]
