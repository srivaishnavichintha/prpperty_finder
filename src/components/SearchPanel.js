import React from 'react';

const SearchPanel = ({ onFilterChange, onDrawToggle, resultsCount, isDrawing }) => {
  return (
    <div className="search-filters" style={{ padding: '20px', background: '#f4f4f4' }}>
      <h3>Advanced Search</h3>
      
      {/* 1. Location Autocomplete (Req 7 & 12) */}
      <div className="filter-group">
        <label>Location</label>
        <input 
          type="text" 
          data-testid="location-autocomplete" 
          placeholder="Search City..." 
          onChange={(e) => onFilterChange('location', e.target.value)}
        />
      </div>

      {/* 2. Radius Slider (Req 7 & 13) */}
      <div className="filter-group">
        <label>Search Radius (km)</label>
        <input 
          type="range" 
          min="1" 
          max="50" 
          data-testid="search-radius-slider"
          onChange={(e) => onFilterChange('radius', e.target.value)}
        />
      </div>

      {/* 3. Price Inputs (Req 7) */}
      <div className="filter-group">
        <input 
          type="number" 
          data-testid="price-min-input" 
          placeholder="Min Price" 
          onChange={(e) => onFilterChange('priceMin', e.target.value)}
        />
        <input 
          type="number" 
          data-testid="price-max-input" 
          placeholder="Max Price" 
          onChange={(e) => onFilterChange('priceMax', e.target.value)}
        />
      </div>

      {/* 4. Bedrooms (Req 7) */}
      <div className="filter-group">
        <select 
          data-testid="bedrooms-select" 
          onChange={(e) => onFilterChange('bedrooms', e.target.value)}
        >
          <option value="0">Any Bedrooms</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
        </select>
      </div>

      {/* 5. Draw Boundary (Req 7 & 14) */}
      <button 
        data-testid="draw-boundary-button" 
        onClick={onDrawToggle}
        style={{ backgroundColor: isDrawing ? '#ff4d4d' : '#007bff', color: 'white' }}
      >
        {isDrawing ? 'Cancel Drawing' : 'Draw Search Area'}
      </button>

      {/* 6. Apply & Results (Req 7) */}
      <button data-testid="apply-filters-button">Apply Filters</button>
      
      <div style={{ marginTop: '10px', fontWeight: 'bold' }}>
        Results: <span data-testid="results-count">{resultsCount}</span>
      </div>
    </div>
  );
};

export default SearchPanel;