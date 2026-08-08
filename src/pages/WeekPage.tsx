import { Link } from 'react-router-dom'
import {
  dayBlocksDone,
  getNextWeek,
  getWeekById,
  isDayComplete,
} from '../data/curriculum'
import { useProgress } from '../store/ProgressContext'

export function WeekPage() {
  const { state, isDone, setCurrentWeek } = useProgress()
  const week = getWeekById(state.currentWeekId)
  const nextWeek = getNextWeek(state.currentWeekId)

  if (!week) {
    return <div className="empty">Week not found.</div>
  }

  const doneCount = week.days.filter((d) => isDayComplete(d, isDone)).length
  const allDone = doneCount === week.days.length

  return (
    <div className="stack">
      <div>
        <div className="chip teal">{week.theme}</div>
        <h1 className="h1" style={{ marginTop: '0.5rem' }}>
          {week.title}
        </h1>
        <p className="muted" style={{ marginTop: 0 }}>
          {week.summary}
        </p>
      </div>

      <div className="card">
        <div className="row between" style={{ marginBottom: '0.55rem' }}>
          <strong>
            {doneCount}/{week.days.length} Days
          </strong>
          <span className="muted small">Week {week.weekNumber}</span>
        </div>
        <div className="progress-bar light">
          <span
            style={{
              width: `${Math.round((doneCount / week.days.length) * 100)}%`,
            }}
          />
        </div>
      </div>

      <div className="stack">
        {week.days.map((day) => {
          const done = isDayComplete(day, isDone)
          const progress = dayBlocksDone(day, isDone)
          return (
            <Link
              key={day.id}
              to={`/activity/${day.id}`}
              className={`list-link${done ? ' done' : ''}`}
            >
              <div>
                <div>
                  <strong>
                    Day {day.dayIndex}: {day.title}
                  </strong>
                </div>
                <div className="meta">
                  ~{day.durationMin} min · {progress.done}/{progress.total}{' '}
                  blocks · {progress.minutesDone}/{progress.minutesTotal} min
                  done
                </div>
              </div>
              <span className={`chip${done ? ' ok' : ''}`}>
                {done ? 'Done' : 'Open'}
              </span>
            </Link>
          )
        })}
      </div>

      <section className="stack">
        <h2 className="h2">This Week’s Projects</h2>
        <p className="muted small" style={{ marginTop: 0 }}>
          Extra experiments on top of your daily hour plan.
        </p>
        {week.projects.map((project) => (
          <Link
            key={project.id}
            to={`/project/${project.id}`}
            className={`list-link${isDone(project.id) ? ' done' : ''}`}
          >
            <div>
              <strong>{project.title}</strong>
              <div className="meta">~{project.durationMin} min</div>
            </div>
            <span className={`chip${isDone(project.id) ? ' ok' : ' teal'}`}>
              {isDone(project.id) ? 'Done' : 'Try'}
            </span>
          </Link>
        ))}
      </section>

      {allDone && nextWeek && (
        <button
          type="button"
          className="btn btn-primary btn-block"
          onClick={() => setCurrentWeek(nextWeek.id)}
        >
          Advance To Next Week
        </button>
      )}
    </div>
  )
}
