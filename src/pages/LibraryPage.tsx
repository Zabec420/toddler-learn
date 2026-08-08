import { useMemo, useState } from 'react'
import { getFirstWeekForTrack, getWeeksForTrack } from '../data/curriculum'
import { useProgress } from '../store/ProgressContext'
import { TRACKS, type TrackId } from '../types/curriculum'

export function LibraryPage() {
  const { state, setTrackAndWeek, isDone } = useProgress()
  const [track, setTrack] = useState<TrackId>(state.currentTrack)
  const weeks = useMemo(() => getWeeksForTrack(track), [track])
  const meta = TRACKS.find((t) => t.id === track)

  return (
    <div className="stack">
      <div>
        <h1 className="h1">Library</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          Browse tracks by age band. You can replay any week anytime.
        </p>
      </div>

      <div className="field">
        <label htmlFor="track">Track</label>
        <select
          id="track"
          value={track}
          onChange={(e) => setTrack(e.target.value as TrackId)}
        >
          {TRACKS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title} ({t.ageLabel})
            </option>
          ))}
        </select>
      </div>

      {meta && (
        <div className="banner">
          <strong>{meta.title}</strong> — {meta.description}
          {weeks.length <= 2 && track !== 'foundations' && track !== 'early-words' && (
            <> Starter weeks included; more content can expand later.</>
          )}
        </div>
      )}

      <div className="stack">
        {weeks.map((week) => {
          const doneDays = week.days.filter((d) => isDone(d.id)).length
          const active = state.currentWeekId === week.id
          return (
            <article key={week.id} className="card stack">
              <div className="row between">
                <div>
                  <div className="muted small">Week {week.weekNumber}</div>
                  <h2 className="h2" style={{ margin: 0 }}>
                    {week.title}
                  </h2>
                </div>
                {active && <span className="chip ok">Current</span>}
              </div>
              <p className="muted small" style={{ margin: 0 }}>
                {week.theme} · {doneDays}/{week.days.length} days done
              </p>
              <p style={{ margin: 0 }}>{week.summary}</p>
              <button
                type="button"
                className={`btn ${active ? 'btn-secondary' : 'btn-primary'} btn-block`}
                onClick={() => setTrackAndWeek(week.track, week.id)}
              >
                {active ? 'Already Current Week' : 'Set As Current Week'}
              </button>
            </article>
          )
        })}
      </div>

      {weeks.length === 0 && (
        <div className="empty">
          <p>No weeks in this track yet.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              const first = getFirstWeekForTrack('foundations')
              if (first) setTrackAndWeek(first.track, first.id)
              setTrack('foundations')
            }}
          >
            Go To Foundations
          </button>
        </div>
      )}
    </div>
  )
}
