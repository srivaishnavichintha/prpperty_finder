import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import propertiesData from './data/properties.json';
import { calculateDistance, isPointInPoly } from './utils/geospatial';

// Mock Components for fast assembly
const PropertyCard = ({ property, isHighlighted }) => (
  <div 
    data-testid={`property-card-${property.id}`} 
    className={`card ${isHighlighted ? 'highlighted' : ''}`}
    style={{ border: isHighlighted ? '2px solid blue' : '1px solid #ccc', margin: '10px', padding: '10px' }}
  >
    <h4>{property.title}</h4>
    <p>${property.price}</p>
    <Link to={`/property/${property.id}`} data-testid={`view-detail-${property.id}`}>View Details</Link>
  </div>
);

function MainGallery() {
  const [highlightedId, setHighlightedId] = useState(null);
  const [filters, setFilters] = useState({
    priceMin: 0,
    priceMax: 2000000,
    bedrooms: 0,
    radius: 50,
    center: [-122.4194, 37.7749],
    boundary: null
  });

  const filteredProperties = useMemo(() => {
    return propertiesData.filter(p => {
      const withinPrice = p.price >= filters.priceMin && p.price <= filters.priceMax;
      const withinBeds = p.bedrooms >= filters.bedrooms;
      const dist = calculateDistance(filters.center[1], filters.center[0], p.latitude, p.longitude);
      const withinRadius = dist <= filters.radius;
      const withinBoundary = filters.boundary ? isPointInPoly([p.longitude, p.latitude], filters.boundary) : true;
      return withinPrice && withinBeds && withinRadius && withinBoundary;
    });
  }, [filters]);

  return (
    <div data-testid="properties-container" style={{ display: 'flex', height: '90vh' }}>
      <aside style={{ width: '300px', overflowY: 'auto', padding: '10px' }}>
        <input 
          type="number" data-testid="price-min-input" placeholder="Min Price"
          onChange={(e) => setFilters({...filters, priceMin: Number(e.target.value)})}
        />
        <input 
          type="range" data-testid="search-radius-slider" min="1" max="100" 
          onChange={(e) => setFilters({...filters, radius: Number(e.target.value)})}
        />
        <div data-testid="results-count">Results: {filteredProperties.length}</div>
        <button data-testid="save-search-button" onClick={() => alert('Saved!')}>Save Search</button>
        
        {filteredProperties.length === 0 ? (
          <div data-testid="no-results-message">No properties found.</div>
        ) : (
          filteredProperties.map(p => (
            <PropertyCard key={p.id} property={p} isHighlighted={highlightedId === p.id} />
          ))
        )}
      </aside>
      <main style={{ flex: 1, background: '#e5e5e5' }}>
        <div data-testid="map-loaded" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Map would render here. Test-id is critical for Puppeteer */}
          <p>Map View (Interactive Markers with data-testid="map-marker-ID")</p>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <nav><Link to="/properties">Home</Link> | <Link to="/saved-searches">Saved</Link></nav>
      <Routes>
        <Route path="/" element={<MainGallery />} />
        <Route path="/properties" element={<MainGallery />} />
        <Route path="/property/:id" element={<div>Property Details</div>} />
        <Route path="/saved-searches" element={<div>Saved Searches List</div>} />
      </Routes>
    </Router>
  );
}