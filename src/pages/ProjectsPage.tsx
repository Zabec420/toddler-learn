import { Link } from 'react-router-dom'
import { getWeekById } from '../data/curriculum'
import { useProgress } from '../store/ProgressContext'

export function ProjectsPage() {
  const { state, isDone } = useProgress()
  const week = getWeekById(state.currentWeekId)

  if (!week) {
    return <div className="empty">No projects for this week.</div>
  }

  return (
    <div className="stack">
      <div>
        <h1 className="h1">Projects</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          Interactive experiments for {week.title}. Still learning — just more
          playful.
        </p>
      </div>

      {week.projects.map((project) => (
        <Link
          key={project.id}
          to={`/project/${project.id}`}
          className="card"
          style={{ display: 'block' }}
        >
          <div className="row between">
            <h2 className="h2" style={{ margin: 0 }}>
              {project.title}
            </h2>
            {isDone(project.id) ? (
              <span className="chip ok">Done</span>
            ) : (
              <span className="chip teal">Try</span>
            )}
          </div>
          <p className="muted small">{project.why}</p>
          <div className="materials">
            {project.materials.map((m) => (
              <span key={m} className="chip">
                {m}
              </span>
            ))}
          </div>
        </Link>
      ))}
    </div>
  )
}
