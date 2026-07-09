import './Hero.css'

export default function Hero({ subscribed, setSubscribed }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">Simple landing page</span>
        <h1>Build a clean React landing page in minutes.</h1>
        <p>
          A beginner-friendly layout with a bold hero, feature cards, and a
          single useState hook to show interactive state.
        </p>
        <div className="hero-buttons">
          <button className="button primary" onClick={() => setSubscribed(!subscribed)}>
            {subscribed ? 'Subscribed' : 'Subscribe Now'}
          </button>
          <button className="button secondary">Learn More</button>
        </div>
      </div>
      <div className="hero-panel">
        <div className="status-card">
          <p className="status-label">Subscription status</p>
          <strong>{subscribed ? 'Active' : 'Ready to subscribe'}</strong>
          <p>{subscribed ? 'Thanks for joining!' : 'Click the button to activate.'}</p>
        </div>
      </div>
    </section>
  )
}
