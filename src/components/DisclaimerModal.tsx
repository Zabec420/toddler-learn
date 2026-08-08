import { useProgress } from '../store/ProgressContext'

export function DisclaimerModal() {
  const { state, acknowledgeDisclaimer } = useProgress()
  if (state.disclaimerSeen) return null

  return (
    <div className="disclaimer-overlay" role="dialog" aria-modal="true">
      <div className="disclaimer-sheet stack">
        <h2 className="h2">A Quick Note</h2>
        <p style={{ margin: 0 }}>
          This companion helps you practice early communication at home. It is
          not a medical device or diagnosis tool.
        </p>
        <p style={{ margin: 0 }}>
          If your child is not using words or gestures by around 18-24 months,
          please talk with your pediatrician about hearing and early
          intervention. Home practice works best alongside professional support.
        </p>
        <button
          type="button"
          className="btn btn-primary btn-block"
          onClick={acknowledgeDisclaimer}
        >
          Got It
        </button>
      </div>
    </div>
  )
}
