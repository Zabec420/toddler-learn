import { Link } from 'react-router-dom'
import {
  dayBlocksDone,
  getNextWeek,
  getWeekById,
  isDayComplete,
} from '../data/curriculum'
import { IconMascot, IconSpark } from '../components/Icons'
import { useProgress } from '../store/ProgressContext'
import { SKILL_LABELS } from '../types/curriculum'

export function HomePage() {
  const { state, streak, isDone } = useProgress()
  const week = getWeekById(state.currentWeekId)
  const completedDays =
    week?.days.filter((d) => isDayComplete(d, isDone)).length ?? 0
  const totalDays = week?.days.length ?? 0
  const nextIncomplete = week?.days.find((d) => !isDayComplete(d, isDone))
  const weekDone = totalDays > 0 && completedDays === totalDays
  const nextWeek = weekDone ? getNextWeek(state.currentWeekId) : undefined
  const pct = totalDays ? Math.round((completedDays / totalDays) * 100) : 0
  const todayProgress = nextIncomplete
    ? dayBlocksDone(nextIncomplete, isDone)
    : null

  if (!week) {
    return (
      <div className="empty">
        <IconMascot className="hero-mascot" />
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
          <span className="chip coral">Week {week.weekNumber}</span>
          <span className="chip sky row" style={{ gap: '0.25rem' }}>
            <IconSpark className="chip-ico" />
            {streak} Day Streak
          </span>
        </div>
        <div
          className="row between"
          style={{ marginTop: '0.65rem', alignItems: 'flex-start' }}
        >
          <h1 className="h1" style={{ margin: 0, flex: 1 }}>
            {week.title}
          </h1>
          <IconMascot className="hero-mascot" />
        </div>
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
            <div className="muted small">Today’s Hour Plan</div>
            <h2 className="h2">{nextIncomplete.title}</h2>
            <p className="muted small" style={{ margin: 0 }}>
              ~{nextIncomplete.durationMin} min across the day ·{' '}
              {nextIncomplete.skills.map((s) => SKILL_LABELS[s]).join(' · ')}
            </p>
          </div>
          <p style={{ margin: 0 }}>{nextIncomplete.goal}</p>
          {todayProgress && (
            <>
              <div className="progress-bar light">
                <span
                  style={{
                    width: `${
                      todayProgress.minutesTotal
                        ? Math.round(
                            (todayProgress.minutesDone /
                              todayProgress.minutesTotal) *
                              100,
                          )
                        : 0
                    }%`,
                  }}
                />
              </div>
              <p className="muted small" style={{ margin: 0 }}>
                {todayProgress.minutesDone} / {todayProgress.minutesTotal}{' '}
                minutes · {todayProgress.done}/{todayProgress.total} blocks
              </p>
            </>
          )}
          <Link
            to={`/activity/${nextIncomplete.id}`}
            className="btn btn-primary btn-block"
          >
            {todayProgress && todayProgress.done > 0
              ? 'Continue Today'
              : 'Start Today’s Hour'}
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
            <Link to="/week" className="btn btn-primary btn-block">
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
        Spread practice through the day: morning focus, play lab, snack
        requests, movement, care routines, and tiny micro moments. Short and
        joyful beats long and forced.
      </div>
    </div>
  )
}
