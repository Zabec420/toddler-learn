import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getProjectById } from '../data/curriculum'
import { useProgress } from '../store/ProgressContext'
import { SKILL_LABELS } from '../types/curriculum'

export function ProjectDetailPage() {
  const { projectId = '' } = useParams()
  const navigate = useNavigate()
  const { isDone, markComplete, unmarkComplete } = useProgress()
  const found = useMemo(() => getProjectById(projectId), [projectId])
  const [stepIndex, setStepIndex] = useState(0)

  if (!found) {
    return (
      <div className="empty">
        <p>Project not found.</p>
        <Link to="/projects" className="btn btn-secondary">
          Back To Projects
        </Link>
      </div>
    )
  }

  const { week, project } = found
  const done = isDone(project.id)
  const step = project.steps[stepIndex]
  const last = stepIndex >= project.steps.length - 1

  return (
    <div className="stack">
      <button
        type="button"
        className="btn btn-ghost"
        style={{ alignSelf: 'flex-start' }}
        onClick={() => navigate(-1)}
      >
        Back
      </button>

      <div>
        <div className="muted small">{week.title}</div>
        <h1 className="h1">{project.title}</h1>
        <p>{project.why}</p>
        <div className="row" style={{ flexWrap: 'wrap' }}>
          {project.skills.map((s) => (
            <span key={s} className="chip teal">
              {SKILL_LABELS[s]}
            </span>
          ))}
          <span className="chip">~{project.durationMin} Min</span>
        </div>
      </div>

      <section className="card stack">
        <h2 className="h2">Materials</h2>
        <div className="materials">
          {project.materials.map((m) => (
            <span key={m} className="chip">
              {m}
            </span>
          ))}
        </div>
      </section>

      <div className="card stack">
        <div className="row between">
          <strong>
            Step {stepIndex + 1} of {project.steps.length}
          </strong>
          {done && <span className="chip ok">Completed</span>}
        </div>

        {step && (
          <div className="step-card">
            <h3>Do</h3>
            <p className="kv">{step.do}</p>
            {step.say && (
              <p className="kv">
                <strong>You Say</strong> {step.say}
              </p>
            )}
            {step.wait && (
              <p className="kv">
                <strong>You Wait</strong> {step.wait}
              </p>
            )}
            {step.celebrate && (
              <p className="kv">
                <strong>Celebrate</strong> {step.celebrate}
              </p>
            )}
            {step.success && (
              <p className="kv">
                <strong>Success</strong> {step.success}
              </p>
            )}
          </div>
        )}

        <div className="row">
          <button
            type="button"
            className="btn btn-ghost"
            disabled={stepIndex === 0}
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
          >
            Previous
          </button>
          {!last ? (
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() => setStepIndex((i) => i + 1)}
            >
              Next Step
            </button>
          ) : done ? (
            <button
              type="button"
              className="btn btn-secondary"
              style={{ flex: 1 }}
              onClick={() => unmarkComplete(project.id)}
            >
              Undo Complete
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() => {
                markComplete(project.id)
                navigate('/projects')
              }}
            >
              Mark Complete
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
