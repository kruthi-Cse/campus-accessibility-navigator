import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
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

          <a href="/map" className="explore-btn">
            Explore Campus →
          </a>
          <Link to="/login" className="login-home-btn">
           Login
          </Link>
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
            <p>Explore important campus locations.</p>
          </div>

          <div className="feature-card">
            <span>♿</span>
            <h3>Accessible Routes</h3>
            <p>Discover accessibility-friendly routes.</p>
          </div>

          <div className="feature-card">
            <span>🤖</span>
            <h3>AI Assistant</h3>
            <p>Get help with campus-related questions.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
