
import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2>Campus<span>Nav</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <button>Get Started</button>
        </div>
      </nav>

      <section className="hero-section" id="home">
        <div className="hero-content">
          <p className="tagline">SMART CAMPUS NAVIGATION</p>

          <h1>
            Explore Your Campus,
            <span> Without Limits.</span>
          </h1>

          <p className="description">
            Find accessible routes, explore campus locations
            and navigate your college with confidence.
          </p>

          <button className="explore-btn">
            Explore Campus →
          </button>
        </div>

        <div className="hero-card">
          <div className="map-icon">📍</div>
          <h3>Your Campus, Your Way</h3>
          <p>Accessible navigation made simple.</p>
        </div>
      </section>

      <section className="features" id="features">
        <h2>Everything You Need</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <span>🗺️</span>
            <h3>Campus Map</h3>
            <p>Explore important locations around campus.</p>
          </div>

          <div className="feature-card">
            <span>♿</span>
            <h3>Accessible Routes</h3>
            <p>Find routes designed for accessibility.</p>
          </div>

          <div className="feature-card">
            <span>🤖</span>
            <h3>AI Assistant</h3>
            <p>Get help with campus-related questions.</p>
          </div>
        </div>
      </section>

      <footer id="about">
        <p>© 2026 CampusNav | Campus Accessibility Navigator</p>
      </footer>
    </div>
  )
}

export default App
