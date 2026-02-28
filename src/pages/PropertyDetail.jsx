import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import propertiesData from '../data/properties.json';
import { calculateDistance } from '../utils/haversine';

const PropertyDetail = () => {
  const { id } = useParams();
  const property = propertiesData.find(p => p.id === parseInt(id));

  // Mock Amenities for Requirement 17
  const amenities = [
    { name: "Central Station", lat: 37.7740, lng: -122.4180 },
    { name: "City Park", lat: 37.7800, lng: -122.4200 }
  ];

  if (!property) return <div>Property not found</div>;

  return (
    <div data-testid="property-detail-container" style={{ padding: '20px' }}>
      <h1 data-testid="property-title">{property.title}</h1>
      <p data-testid="property-price" style={{ fontSize: '24px', fontWeight: 'bold' }}>
        ${property.price.toLocaleString()}
      </p>
      <p data-testid="property-full-address">
        {property.address}, {property.city}, {property.state} {property.zipcode}
      </p>

      {/* Requirement 8: Map & Coordinates */}
      <div data-testid="property-map" style={{ height: '300px', background: '#eee', margin: '20px 0' }}>
        {/* Simplified Map Placeholder or Static Map */}
        Map showing {property.title}
      </div>
      
      <div data-testid="property-coordinates">
        {property.latitude}, {property.longitude}
      </div>

      {/* Requirement 17: Nearby Amenities & Distance Calculation */}
      <section>
        <h3>Nearby Amenities</h3>
        <div data-testid="nearby-amenities">
          {amenities.map((amenity, index) => {
            const distance = calculateDistance(
              property.latitude, 
              property.longitude, 
              amenity.lat, 
              amenity.lng
            );
            return (
              <div key={index} style={{ marginBottom: '10px' }}>
                <strong>{amenity.name}</strong>: 
                <span data-testid={`amenity-distance-${index}`}>
                   {distance.toFixed(2)} km away
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default PropertyDetail;