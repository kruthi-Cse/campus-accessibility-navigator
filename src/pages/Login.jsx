
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, MapPin } from 'lucide-react'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function handleLogin(e) {
    e.preventDefault()

    if (!email || !password) {
      alert('Please enter your email and password')
      return
    }

    alert('Login form submitted! Authentication will be connected later.')
  }

  return (
    <div className="login-container">
      <div className="login-card">

        <div className="login-logo">
          <MapPin size={35} />
        </div>

        <h1>Welcome Back!</h1>
        <p>Login to Campus Accessibility Navigator</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <div className="login-input">
            <Mail size={19} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>
          <div className="login-input">
            <Lock size={19} />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-button">
            Login
          </button>
        </form>

        <p className="login-footer">
          New to CampusNav? <Link to="/register">Create an account</Link>
        </p>

        <Link to="/" className="back-home">
          Back to Home
        </Link>

      </div>
    </div>
  )
}

export default Login
