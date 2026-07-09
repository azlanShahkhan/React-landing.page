import './Testimonials.css'

export default function Testimonials() {
  return (
    <section id="testimonials" className="section testimonials-section">
      <h2>What people say</h2>
      <div className="testimonial-grid">
        <div className="testimonial-card">
          <p>"A clean and simple landing page that helped me learn React faster."</p>
          <span>Alex, beginner developer</span>
        </div>
        <div className="testimonial-card">
          <p>"Nice layout and easy to edit. I can see how the hero and cards work."</p>
          <span>Mia, student</span>
        </div>
      </div>
    </section>
  )
}
