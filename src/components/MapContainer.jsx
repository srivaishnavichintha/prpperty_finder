import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import MapboxDraw from "@mapbox/mapbox-gl-draw";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import 'mapbox-gl/dist/mapbox-gl.css';

const MapContainer = ({ properties, isDrawingMode, onBoundaryCreated }) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const draw = useRef(null);
  const [isBoundaryActive, setIsBoundaryActive] = useState(false);

  useEffect(() => {
    if (map.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v11',
      center: [-122.4194, 37.7749], // San Francisco
      zoom: 12
    });

    // Initialize Draw Plugin
    draw.current = new MapboxDraw({
      displayControlsDefault: false,
      controls: { polygon: true, trash: true },
      defaultMode: 'simple_select'
    });
    map.current.addControl(draw.current);

    map.current.on('load', () => {
      // REQUIREMENT 6: Map Loaded Indicator
      const loadedDiv = document.createElement('div');
      loadedDiv.setAttribute('data-testid', 'map-loaded');
      document.body.appendChild(loadedDiv);
      window.mapboxMap = map.current; // Critical for Puppeteer access
    });

    // REQUIREMENT 14: Listen for polygon completion
    map.current.on('draw.create', (e) => {
      const coords = e.features[0].geometry.coordinates[0];
      setIsBoundaryActive(true);
      onBoundaryCreated(coords);
    });
  }, []);

  // Toggle Drawing Mode based on button click from Step 5
  useEffect(() => {
    if (isDrawingMode && draw.current) {
      draw.current.changeMode('draw_polygon');
    }
  }, [isDrawingMode]);

  return (
    <div data-testid="map-container" style={{ width: '100%', height: '500px', position: 'relative' }}>
      <div ref={mapContainer} style={{ height: '100%' }} />
      
      {/* REQUIREMENT 14: Hidden element to signal Puppeteer that a filter is active */}
      {isBoundaryActive && (
        <div data-testid="boundary-active" style={{ display: 'none' }}>Active</div>
      )}
      
      {isBoundaryActive && (
        <button 
          data-testid="clear-boundary-button" 
          onClick={() => {
            draw.current.deleteAll();
            setIsBoundaryActive(false);
            onBoundaryCreated(null);
          }}
          style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 1 }}
        >
          Clear Boundary
        </button>
      )}
    </div>
  );
};

export default MapContainer;