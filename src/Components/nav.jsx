import './Nav.css'

export default function Nav() {
  return (
    <header className="topbar">
      <div className="brand">React Landing</div>
      <nav className="topnav">
        <a href="#features">Features</a>
        <a href="#about">About</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}
