import './Features.css'

export default function Features() {
  return (
    <section id="features" className="section features-section">
      <div className="section-heading">
        <h2>Features</h2>
        <p>Everything you need for a simple landing page design that is easy to edit.</p>
      </div>
      <div className="feature-grid">
        <article className="feature-card">
          <h3>Fast setup</h3>
          <p>Open this project and start customizing the copy and colors right away.</p>
        </article>
        <article className="feature-card">
          <h3>Modern style</h3>
          <p>Bold headings, soft cards, and clean spacing create a polished experience.</p>
        </article>
        <article className="feature-card">
          <h3>Single hook</h3>
          <p>Only one React hook is used: useState. That keeps the code simple.</p>
        </article>
      </div>
    </section>
  )
}
