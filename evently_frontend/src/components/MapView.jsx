import React from 'react';
import EventCard from './EventCard'; // Reusing your existing card!
import { Map } from 'lucide-react';

const MapView = ({ events }) => {
  return (
    <div className="map-view-layout">
      
      {/* Left Sidebar: Scrollable list of events */}
      <div className="map-sidebar">
        <h3 style={{ color: '#fff', margin: '0 0 10px 0' }}>Nearby Events</h3>
        {events.map((event) => (
          // We can wrap the EventCard in a div to make it clickable for the map
          <div key={event.id} onClick={() => console.log('Fly map to: ', event.location_name)}>
            <EventCard event={event} />
          </div>
        ))}
      </div>

      {/* Right Area: The Interactive Map Placeholder */}
      <div className="map-placeholder-container">
        <Map size={64} color="#475569" style={{ marginBottom: '16px' }} />
        <h2 style={{ color: '#cbd5e1', margin: '0 0 8px 0' }}>Interactive Map Area</h2>
        <p style={{ maxWidth: '400px', textAlign: 'center' }}>
          here i have to show map using google map api 
        </p>
      </div>

    </div>
  );
};

export default MapView;