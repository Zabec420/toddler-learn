import { useState, type FormEvent } from 'react'
import { allWeeks, isDayComplete } from '../data/curriculum'
import { useProgress } from '../store/ProgressContext'
import { SKILL_LABELS, type Skill } from '../types/curriculum'

export function ProgressPage() {
  const { state, streak, addNote, isDone } = useProgress()
  const [note, setNote] = useState('')

  const completedCount = state.completions.length
  const skillCounts = new Map<Skill, number>()
  for (const week of allWeeks) {
    for (const day of week.days) {
      const items = day.blocks?.length ? day.blocks : [{ id: day.id, skills: day.skills }]
      for (const item of items) {
        if (!isDone(item.id)) continue
        for (const skill of item.skills) {
          skillCounts.set(skill, (skillCounts.get(skill) ?? 0) + 1)
        }
      }
    }
    for (const project of week.projects) {
      if (!isDone(project.id)) continue
      for (const skill of project.skills) {
        skillCounts.set(skill, (skillCounts.get(skill) ?? 0) + 1)
      }
    }
  }

  const topSkills = [...skillCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)

  const daysComplete = allWeeks.reduce(
    (n, w) => n + w.days.filter((d) => isDayComplete(d, isDone)).length,
    0,
  )

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    addNote(note)
    setNote('')
  }

  return (
    <div className="stack">
      <div>
        <h1 className="h1">Progress</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          Track what you’ve practiced and jot quick observations.
        </p>
      </div>

      <div className="grid-2">
        <div className="stat">
          <div className="muted small">Blocks Done</div>
          <div className="num">{completedCount}</div>
        </div>
        <div className="stat">
          <div className="muted small">Streak</div>
          <div className="num">{streak}</div>
        </div>
      </div>

      <div className="stat">
        <div className="muted small">Full Days Complete</div>
        <div className="num">{daysComplete}</div>
      </div>

      <section className="card stack">
        <h2 className="h2">Skills Practiced</h2>
        {topSkills.length === 0 ? (
          <p className="muted" style={{ margin: 0 }}>
            Complete a session to see skills here.
          </p>
        ) : (
          <div className="materials">
            {topSkills.map(([skill, count]) => (
              <span key={skill} className="chip teal">
                {SKILL_LABELS[skill]} · {count}
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="card stack">
        <h2 className="h2">Quick Note</h2>
        <form className="stack" onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="note">What Did You Notice?</label>
            <textarea
              id="note"
              rows={3}
              placeholder="He reached for the ball…"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Save Note
          </button>
        </form>
      </section>

      <section className="stack">
        <h2 className="h2">Recent Notes</h2>
        {state.notes.length === 0 ? (
          <p className="muted">No notes yet.</p>
        ) : (
          state.notes.slice(0, 12).map((n) => (
            <article key={n.id} className="card">
              <div className="muted small">
                {new Date(n.createdAt).toLocaleString()}
              </div>
              <p style={{ margin: '0.35rem 0 0' }}>{n.text}</p>
            </article>
          ))
        )}
      </section>
    </div>
  )
}
