
import { useState } from 'react'
import { MapPin, Search, Accessibility } from 'lucide-react'
import './Map.css'

function Map() {
  const [search, setSearch] = useState('')

  const locations = [
    { name: 'Main Entrance', type: 'Entrance', icon: '🚪' },
    { name: 'Library', type: 'Academic', icon: '📚' },
    { name: 'Canteen', type: 'Food', icon: '🍽️' },
    { name: 'Computer Science Block', type: 'Academic', icon: '💻' },
    { name: 'Auditorium', type: 'Facilities', icon: '🏛️' },
  ]

  const filteredLocations = locations.filter((location) =>
    location.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="map-page">
      <div className="map-header">
        <h1>Campus Map</h1>
        <p>Find places and explore your campus easily.</p>
      </div>

      <div className="map-layout">
        <div className="location-panel">
          <h2>Campus Locations</h2>

          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search locations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {filteredLocations.map((location, index) => (
            <div className="location-item" key={index}>
              <span>{location.icon}</span>
              <div>
                <h3>{location.name}</h3>
                <p>{location.type}</p>
              </div>
            </div>
          ))}

          {filteredLocations.length === 0 && (
            <p>No locations found.</p>
          )}
        </div>

        <div className="map-placeholder">
          <MapPin size={55} />
          <h2>Campus Map Preview</h2>
          <p>The interactive campus map will appear here.</p>

          <div className="accessibility-note">
            <Accessibility size={20} />
            Accessible route navigation coming soon
          </div>
        </div>
      </div>
    </div>
  )
}

export default Map
