import heroImg from './assets/hero.png'
import './App.css'

const advantages = [
  {
    icon: '📄',
    text: 'Get easy access to booking and payment records',
  },
  {
    icon: '✈️',
    text: 'Manage easy post-booking modifications on flights',
  },
  {
    icon: '🛡️',
    text: 'Safe and hygienic stays with MySafety compliant properties',
  },
  {
    icon: '🧾',
    text: 'Enjoy the best-in-class cancellation policies on hotels',
  },
  {
    icon: '💬',
    text: 'Share options directly with your audience on WhatsApp',
  },
  {
    icon: '🏷️',
    text: 'Get booking confirmations printed under your agency’s logo',
  },
]

function App() {
  return (
    <main className="app-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">myPartner Advantages</span>
          <h1>It is a feature-loaded platform!</h1>
          <p className="hero-subtitle">
            Powerful partner tools for bookings, wallet management, support, and customer growth.
          </p>

          <div className="advantages-grid">
            {advantages.map((item) => (
              <article key={item.text} className="advantage-card">
                <span className="card-icon">{item.icon}</span>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-frame">
            <div className="frame-bar">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <img src={heroImg} alt="Partner dashboard preview" />
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
