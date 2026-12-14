
import { MapPin, Accessibility, Bot, Users } from 'lucide-react'

import './About.css'

function About() {
  return (
    <div className="about-page">
      <section className="about-header">
        <p>ABOUT OUR PROJECT</p>
        <h1>Campus Accessibility Navigator</h1>
        <p>
          Making campus navigation easier, smarter and more accessible
          for everyone.
        </p>
      </section>

      <section className="about-content">
        <h2>Our Mission</h2>
        <p>
          Our mission is to help students, staff and visitors navigate
          the campus easily by providing accessible routes, campus
          locations and AI-powered assistance.
        </p>

        <h2>What We Provide</h2>

        <div className="about-grid">
          <div className="about-card">
            <MapPin size={35} />
            <h3>Campus Navigation</h3>
            <p>Find important buildings and facilities.</p>
          </div>

          <div className="about-card">
            <Accessibility size={35} />
            <h3>Accessible Routes</h3>
            <p>Discover routes based on accessibility needs.</p>
          </div>

          <div className="about-card">
            <Bot size={35} />
            <h3>AI Assistance</h3>
            <p>Get answers to campus-related questions.</p>
          </div>

          <div className="about-card">
            <Users size={35} />
            <h3>For Everyone</h3>
            <p>Support a more inclusive campus experience.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
