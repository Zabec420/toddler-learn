import { useState, type FormEvent } from 'react'
import { getFirstWeekForTrack } from '../data/curriculum'
import { useProgress } from '../store/ProgressContext'
import { TRACKS, type TrackId } from '../types/curriculum'

export function SettingsPage() {
  const {
    state,
    setChildName,
    setTrackAndWeek,
    resetProgress,
    exportJson,
  } = useProgress()
  const [name, setName] = useState(state.childName)
  const [track, setTrack] = useState<TrackId>(state.currentTrack)
  const [message, setMessage] = useState('')

  function saveProfile(e: FormEvent) {
    e.preventDefault()
    setChildName(name.trim())
    const first = getFirstWeekForTrack(track)
    if (first && track !== state.currentTrack) {
      setTrackAndWeek(track, first.id)
    }
    setMessage('Profile Saved')
  }

  function downloadExport() {
    const blob = new Blob([exportJson()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'toddler-learn-progress.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="stack">
      <div>
        <h1 className="h1">Settings</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          Child profile, track, export, and install tips.
        </p>
      </div>

      <form className="card stack" onSubmit={saveProfile}>
        <div className="field">
          <label htmlFor="childName">Child’s Name</label>
          <input
            id="childName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Optional"
          />
        </div>
        <div className="field">
          <label htmlFor="startTrack">Starting Track</label>
          <select
            id="startTrack"
            value={track}
            onChange={(e) => setTrack(e.target.value as TrackId)}
          >
            {TRACKS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title} — {t.ageLabel}
              </option>
            ))}
          </select>
        </div>
        <p className="muted small" style={{ margin: 0 }}>
          Changing track jumps to week 1 of that track. Your completions are
          kept.
        </p>
        <button type="submit" className="btn btn-primary">
          Save Profile
        </button>
        {message && <span className="chip ok">{message}</span>}
      </form>

      <section className="card stack">
        <h2 className="h2">Install On Phone</h2>
        <p style={{ margin: 0 }}>
          Open this site in Chrome (Android) or Safari (iPhone), then use{' '}
          <strong>Add To Home Screen</strong>. It works offline after the first
          visit.
        </p>
        <p className="muted small" style={{ margin: 0 }}>
          Later we can wrap this same app as an Android APK with Capacitor.
        </p>
      </section>

      <section className="card stack">
        <h2 className="h2">Data</h2>
        <button type="button" className="btn btn-secondary" onClick={downloadExport}>
          Export Progress
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => {
            if (
              window.confirm(
                'Reset all progress, notes, and profile on this device?',
              )
            ) {
              resetProgress()
              setName('')
              setTrack('foundations')
              setMessage('Progress Reset')
            }
          }}
        >
          Reset Progress
        </button>
      </section>

      <section className="banner">
        This app supports home practice. It is not medical advice. If speech or
        gestures are delayed, talk with your pediatrician or early intervention
        team — they can evaluate hearing and communication and guide next steps.
      </section>
    </div>
  )
}
