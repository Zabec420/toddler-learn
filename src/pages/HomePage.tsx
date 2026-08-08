import { Link } from 'react-router-dom'
import {
  getNextWeek,
  getWeekById,
} from '../data/curriculum'
import { useProgress } from '../store/ProgressContext'
import { SKILL_LABELS } from '../types/curriculum'

export function HomePage() {
  const { state, streak, isDone } = useProgress()
  const week = getWeekById(state.currentWeekId)
  const completedDays =
    week?.days.filter((d) => isDone(d.id)).length ?? 0
  const totalDays = week?.days.length ?? 0
  const nextIncomplete = week?.days.find((d) => !isDone(d.id))
  const weekDone = totalDays > 0 && completedDays === totalDays
  const nextWeek = weekDone ? getNextWeek(state.currentWeekId) : undefined
  const pct = totalDays ? Math.round((completedDays / totalDays) * 100) : 0

  if (!week) {
    return (
      <div className="empty">
        <p>No week selected.</p>
        <Link to="/library" className="btn btn-primary">
          Open Library
        </Link>
      </div>
    )
  }

  return (
    <div className="stack">
      <section className="hero-card">
        <div className="row between">
          <span className="chip">Week {week.weekNumber}</span>
          <span className="small">{streak} Day Streak</span>
        </div>
        <h1 className="h1" style={{ marginTop: '0.75rem' }}>
          {week.title}
        </h1>
        <p>{week.summary}</p>
        <div className="progress-bar" aria-hidden>
          <span style={{ width: `${pct}%` }} />
        </div>
        <p className="small" style={{ marginTop: '0.55rem', marginBottom: 0 }}>
          {completedDays} of {totalDays} days complete
        </p>
      </section>

      {nextIncomplete ? (
        <section className="card stack">
          <div>
            <div className="muted small">Today’s Session</div>
            <h2 className="h2">{nextIncomplete.title}</h2>
            <p className="muted small" style={{ margin: 0 }}>
              ~{nextIncomplete.durationMin} min ·{' '}
              {nextIncomplete.skills.map((s) => SKILL_LABELS[s]).join(' · ')}
            </p>
          </div>
          <p style={{ margin: 0 }}>{nextIncomplete.goal}</p>
          <Link
            to={`/activity/${nextIncomplete.id}`}
            className="btn btn-primary btn-block"
          >
            Start Today
          </Link>
        </section>
      ) : (
        <section className="card stack">
          <h2 className="h2">Week Complete</h2>
          <p className="muted" style={{ margin: 0 }}>
            Beautiful work. Replay a day, try a project, or move to the next
            week.
          </p>
          {nextWeek ? (
            <Link
              to="/week"
              className="btn btn-primary btn-block"
              onClick={() => {
                /* navigation only; advance happens on Week page button */
              }}
            >
              View This Week
            </Link>
          ) : (
            <Link to="/library" className="btn btn-primary btn-block">
              Browse Library
            </Link>
          )}
        </section>
      )}

      <section className="grid-2">
        <Link to="/week" className="stat">
          <div className="muted small">This Week</div>
          <div className="num">
            {completedDays}/{totalDays}
          </div>
        </Link>
        <Link to="/projects" className="stat">
          <div className="muted small">Projects</div>
          <div className="num">{week.projects.length}</div>
        </Link>
      </section>

      <div className="banner">
        Keep sessions short and joyful. Celebrate every look, reach, clap, or
        sound — approximations count.
      </div>
    </div>
  )
}
