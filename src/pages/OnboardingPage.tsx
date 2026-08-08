import { useState, type FormEvent } from 'react'
import { getFirstWeekForTrack } from '../data/curriculum'
import { IconMascot } from '../components/Icons'
import { useProgress } from '../store/ProgressContext'
import { TRACKS, type TrackId } from '../types/curriculum'

export function OnboardingPage() {
  const { setChildName, setTrackAndWeek, completeOnboarding } = useProgress()
  const [name, setName] = useState('')
  const [track, setTrack] = useState<TrackId>('foundations')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setChildName(name.trim())
    const first = getFirstWeekForTrack(track)
    if (first) setTrackAndWeek(track, first.id)
    completeOnboarding()
  }

  return (
    <div className="app-shell" style={{ paddingBottom: '1.5rem' }}>
      <main className="page stack" style={{ paddingTop: '1.5rem' }}>
        <section className="hero-card">
          <div className="row between">
            <span className="chip coral">Welcome</span>
            <IconMascot className="hero-mascot" />
          </div>
          <h1 className="h1" style={{ marginTop: '0.5rem' }}>
            Toddler Learn
          </h1>
          <p>
            Playful daily classes you do together: gestures, imitation,
            requesting, then words. Made for phone or tablet.
          </p>
        </section>

        <form className="card stack" onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="name">Child’s Name (Optional)</label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Leo"
            />
          </div>
          <div className="field">
            <label htmlFor="track">Where To Start</label>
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
          <p className="muted small" style={{ margin: 0 }}>
            For a 22-month-old who isn’t using words or gestures yet, start with{' '}
            <strong>Foundations</strong>. Clapping together is a perfect first
            hook.
          </p>
          <button type="submit" className="btn btn-primary btn-block">
            Start Learning
          </button>
        </form>

        <div className="banner">
          Sessions are about an hour across the day in short bursts. Celebrate
          every tiny try. This is practice at home, not a replacement for
          pediatric or early intervention guidance.
        </div>
      </main>
    </div>
  )
}
