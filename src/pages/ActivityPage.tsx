import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getDayById } from '../data/curriculum'
import { useProgress } from '../store/ProgressContext'
import { SKILL_LABELS } from '../types/curriculum'

export function ActivityPage() {
  const { dayId = '' } = useParams()
  const navigate = useNavigate()
  const { isDone, markComplete, unmarkComplete } = useProgress()
  const found = useMemo(() => getDayById(dayId), [dayId])
  const [stepIndex, setStepIndex] = useState(0)

  if (!found) {
    return (
      <div className="empty">
        <p>Activity not found.</p>
        <Link to="/week" className="btn btn-secondary">
          Back To Week
        </Link>
      </div>
    )
  }

  const { week, day } = found
  const done = isDone(day.id)
  const step = day.steps[stepIndex]
  const last = stepIndex >= day.steps.length - 1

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
        <div className="muted small">
          {week.title} · Day {day.dayIndex}
        </div>
        <h1 className="h1">{day.title}</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          Goal: {day.goal}
        </p>
        <div className="row" style={{ flexWrap: 'wrap' }}>
          {day.skills.map((s) => (
            <span key={s} className="chip teal">
              {SKILL_LABELS[s]}
            </span>
          ))}
          <span className="chip">~{day.durationMin} Min</span>
        </div>
      </div>

      <div className="card stack">
        <div className="row between">
          <strong>
            Step {stepIndex + 1} of {day.steps.length}
          </strong>
          {done && <span className="chip ok">Completed</span>}
        </div>
        <div className="progress-bar light">
          <span
            style={{
              width: `${Math.round(((stepIndex + 1) / day.steps.length) * 100)}%`,
            }}
          />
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
              onClick={() => {
                unmarkComplete(day.id)
              }}
            >
              Undo Complete
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() => {
                markComplete(day.id)
                navigate('/week')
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
