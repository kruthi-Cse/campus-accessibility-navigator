
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Map from './pages/Map'
import About from './pages/About'
import Login from './pages/Login'
import Navbar from './components/Navbar'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/map" element={<Map />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <footer>
        <p>© 2026 CampusNav | Campus Accessibility Navigator</p>
      </footer>
    </BrowserRouter>
  )
}

export default App
