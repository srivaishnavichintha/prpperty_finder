import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SavedSearches = () => {
  const [saved, setSaved] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('saved_searches') || '[]');
    setSaved(data);
  }, []);

  const handleLoad = (search) => {
    // Requirement 16: Restore state and navigate back
    localStorage.setItem('active_search_restore', JSON.stringify(search));
    navigate('/properties');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Your Saved Searches</h2>
      {saved.length === 0 ? (
        <div data-testid="no-saved-searches">No saved searches yet.</div>
      ) : (
        saved.map((item) => (
          <div key={item.id} data-testid={`saved-search-${item.id}`} className="saved-item">
            <span>{item.name}</span>
            <button 
              data-testid={`load-search-${item.id}`} 
              onClick={() => handleLoad(item)}
            >
              Load Search
            </button>
            <button data-testid={`delete-search-${item.id}`}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
};

export default SavedSearches;