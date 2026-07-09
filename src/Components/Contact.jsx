import './Contact.css'

export default function Contact({ subscribed, setSubscribed }) {
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-panel">
        <div>
          <h2>Ready to launch?</h2>
          <p>Click the button and see the subscription state change in this React page.</p>
        </div>
        <button className="button primary" onClick={() => setSubscribed(!subscribed)}>
          {subscribed ? 'Subscribed' : 'Subscribe'}
        </button>
      </div>
    </section>
  )
}
