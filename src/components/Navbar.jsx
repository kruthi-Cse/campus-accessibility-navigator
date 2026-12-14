
import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <MapPin size={26} />
        Campus<span>Nav</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/map">Campus Map</Link>
        <Link to="/about">About</Link>\
        <Link to="/login">Login</Link>
      </div>
    </nav>
  )
}

export default Navbar
