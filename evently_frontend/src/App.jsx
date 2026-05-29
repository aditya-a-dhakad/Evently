import React, { useMemo, useState } from 'react';
import Navbar from './components/Navbar';      
import EventCard from './components/EventCard'; 
import EventModal from './components/EventModal'; // NEW: Import Modal
import MapView from './components/MapView';       // NEW: Import Map
import { eventsData } from './data/MockData';  
import { Zap, TrendingUp, Home, Map } from 'lucide-react'; // Added Home and Map icons
import './index.css';

const App = () => {
  // --- NEW: STATE MANAGEMENT ---
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedEvent, setSelectedEvent] = useState(null);

  // --- EXISTING SORTING LOGIC ---
  const { closingSoon, trending } = useMemo(() => {
    const now = new Date().getTime();
    const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000;

    const closingSoonEvents = eventsData.filter(event => {
      const deadline = new Date(event.registration_deadline).getTime();
      return (deadline - now > 0) && (deadline - now <= sevenDaysInMs);
    });

    const trendingEvents = [...eventsData].sort((a, b) => 
      b.popularity_score - a.popularity_score
    );

    return { closingSoon: closingSoonEvents, trending: trendingEvents };
  }, []);

  // --- NEW: MODAL HANDLERS ---
  const handleCardClick = (eventData) => {
    setSelectedEvent(eventData);
  };

  const closeModal = () => {
    setSelectedEvent(null);
  };

  return (
    <div className="app-container">
      <Navbar />

      {/* NEW: View Switcher Tabs */}
      <div style={{ display: 'flex', gap: '24px', padding: '20px 40px', borderBottom: '1px solid #334155', backgroundColor: '#1e293b' }}>
        <button 
          onClick={() => setCurrentView('dashboard')} 
          style={{ background: 'none', color: currentView === 'dashboard' ? '#3b82f6' : '#94a3b8', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px', fontWeight: 'bold' }}>
          <Home size={20} /> Dashboard
        </button>
        <button 
          onClick={() => setCurrentView('map')} 
          style={{ background: 'none', color: currentView === 'map' ? '#3b82f6' : '#94a3b8', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px', fontWeight: 'bold' }}>
          <Map size={20} /> Map View
        </button>
      </div>
      
      <main>
        {/* CONDITIONAL RENDER: DASHBOARD VIEW */}
        {currentView === 'dashboard' && (
          <>
            <header className="dashboard-hero">
              <h1>Welcome back, Dev.</h1>
              <p>Here's what's happening in your local tech community.</p>
            </header>

            {closingSoon.length > 0 && (
              <section className="events-section">
                <h2 className="section-header">
                  <Zap size={20} color="var(--accent-red)" /> Action Required
                </h2>
                <div className="events-grid">
                  {closingSoon.map(event => (
                    // Added onClick here
                    <EventCard key={event.id} event={event} onClick={() => handleCardClick(event)} />
                  ))}
                </div>
              </section>
            )}

            <section className="events-section">
              <h2 className="section-header">
                <TrendingUp size={20} color="var(--accent-blue)" /> Trending Events
              </h2>
              <div className="events-grid">
                {trending.map(event => (
                  // Added onClick here
                  <EventCard key={event.id} event={event} onClick={() => handleCardClick(event)} />
                ))}
              </div>
            </section>
          </>
        )}

        {/* CONDITIONAL RENDER: MAP VIEW */}
        {currentView === 'map' && (
          // Pass the original eventsData and the click handler to the map
          <MapView events={eventsData} onEventClick={handleCardClick} /> 
        )}
      </main>

      {/* CONDITIONAL RENDER: EVENT MODAL */}
      {selectedEvent && (
        <EventModal event={selectedEvent} onClose={closeModal} />
      )}
    </div>
  );
};

export default App;