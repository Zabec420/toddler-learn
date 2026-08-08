import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  dayBlocksDone,
  getBlockById,
  getDayById,
  isDayComplete,
} from '../data/curriculum'
import { useProgress } from '../store/ProgressContext'
import {
  BLOCK_KIND_LABELS,
  SKILL_LABELS,
  type BlockKind,
  type DayBlock,
} from '../types/curriculum'
import {
  IconFocus,
  IconMicro,
  IconPlay,
  IconRoutine,
} from '../components/Icons'

function BlockKindIcon({ kind }: { kind: BlockKind }) {
  const Icon =
    kind === 'focus'
      ? IconFocus
      : kind === 'play'
        ? IconPlay
        : kind === 'routine'
          ? IconRoutine
          : IconMicro
  return (
    <span className={`list-link-icon ${kind}`} aria-hidden>
      <Icon />
    </span>
  )
}

function BlockPlayer({ block, dayId }: { block: DayBlock; dayId: string }) {
  const navigate = useNavigate()
  const { isDone, markComplete, unmarkComplete } = useProgress()
  const [stepIndex, setStepIndex] = useState(0)
  const done = isDone(block.id)
  const step = block.steps[stepIndex]
  const last = stepIndex >= block.steps.length - 1

  return (
    <div className="stack">
      <button
        type="button"
        className="btn btn-ghost"
        style={{ alignSelf: 'flex-start' }}
        onClick={() => navigate(`/activity/${dayId}`)}
      >
        Back To Day Plan
      </button>

      <div>
        <div className="muted small">
          {block.when} · {BLOCK_KIND_LABELS[block.kind]}
        </div>
        <h1 className="h1">{block.title}</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          {block.goal}
        </p>
        <div className="row" style={{ flexWrap: 'wrap' }}>
          {block.skills.map((s) => (
            <span key={s} className="chip teal">
              {SKILL_LABELS[s]}
            </span>
          ))}
          <span className="chip">~{block.durationMin} Min</span>
        </div>
      </div>

      <div className="card stack">
        <div className="row between">
          <strong>
            Step {stepIndex + 1} of {block.steps.length}
          </strong>
          {done && <span className="chip ok">Completed</span>}
        </div>
        <div className="progress-bar light">
          <span
            style={{
              width: `${Math.round(((stepIndex + 1) / block.steps.length) * 100)}%`,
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
              onClick={() => unmarkComplete(block.id)}
            >
              Undo Complete
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() => {
                markComplete(block.id)
                navigate(`/activity/${dayId}`)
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

export function ActivityPage() {
  const { dayId = '', blockId } = useParams()
  const navigate = useNavigate()
  const { isDone, markComplete } = useProgress()
  const found = useMemo(() => getDayById(dayId), [dayId])
  const blockFound = useMemo(
    () => (blockId ? getBlockById(blockId) : undefined),
    [blockId],
  )

  useEffect(() => {
    if (!found) return
    if (isDayComplete(found.day, isDone) && !isDone(found.day.id)) {
      markComplete(found.day.id)
    }
  }, [found, isDone, markComplete])

  if (blockId && blockFound) {
    return <BlockPlayer block={blockFound.block} dayId={blockFound.day.id} />
  }

  if (!found) {
    return (
      <div className="empty">
        <p>Day plan not found.</p>
        <Link to="/week" className="btn btn-secondary">
          Back To Week
        </Link>
      </div>
    )
  }

  const { week, day } = found
  const blocks = day.blocks ?? []
  const progress = dayBlocksDone(day, isDone)
  const dayDone = isDayComplete(day, isDone)
  const nextBlock = blocks.find((b) => !isDone(b.id))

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
          {day.goal}
        </p>
        <div className="row" style={{ flexWrap: 'wrap' }}>
          {day.skills.map((s) => (
            <span key={s} className="chip teal">
              {SKILL_LABELS[s]}
            </span>
          ))}
          <span className="chip">~{day.durationMin} Min Today</span>
          {dayDone && <span className="chip ok">Day Complete</span>}
        </div>
      </div>

      <section className="card stack">
        <div className="row between">
          <strong>
            {progress.minutesDone} / {progress.minutesTotal} Minutes
          </strong>
          <span className="muted small">
            {progress.done}/{progress.total} Blocks
          </span>
        </div>
        <div className="progress-bar light">
          <span
            style={{
              width: `${
                progress.minutesTotal
                  ? Math.round(
                      (progress.minutesDone / progress.minutesTotal) * 100,
                    )
                  : 0
              }%`,
            }}
          />
        </div>
        <p className="muted small" style={{ margin: 0 }}>
          Aim for about an hour across the day in short bursts. Toddlers learn
          best in many small playful moments, not one long lesson.
        </p>
        {nextBlock && (
          <Link
            to={`/activity/${day.id}/${nextBlock.id}`}
            className="btn btn-primary btn-block"
          >
            Continue Next Block
          </Link>
        )}
      </section>

      <section className="stack">
        <h2 className="h2">Today’s Hour Plan</h2>
        {blocks.map((block) => {
          const done = isDone(block.id)
          return (
            <Link
              key={block.id}
              to={`/activity/${day.id}/${block.id}`}
              className={`list-link${done ? ' done' : ''}`}
            >
              <BlockKindIcon kind={block.kind} />
              <div className="list-link-body">
                <div className="meta">{block.when}</div>
                <div>
                  <strong>{block.title}</strong>
                </div>
                <div className="meta">
                  {BLOCK_KIND_LABELS[block.kind]} · ~{block.durationMin} min
                </div>
              </div>
              <span className={`chip${done ? ' ok' : ' coral'}`}>
                {done ? 'Done' : 'Start'}
              </span>
            </Link>
          )
        })}
      </section>

      {dayDone && (
        <p className="banner" style={{ margin: 0 }}>
          Beautiful hour of practice. Replay any block anytime, or open a weekly
          project for extra fun.
        </p>
      )}
    </div>
  )
}
