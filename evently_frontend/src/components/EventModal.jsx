import React, { useState } from 'react';
import { X, MapPin, Clock, Users, Navigation, ArrowLeft, Check } from 'lucide-react';

const EventModal = ({ event, onClose }) => {
  // --- STATE ---
  const [showBuddies, setShowBuddies] = useState(false);
  const [sentRequests, setSentRequests] = useState([]);

  if (!event) return null;

  // --- MOCK BUDDY DATA (This will come from Django later) ---
  const mockBuddies = [
    { id: 101, name: "Rahul S.", match: "95%", init: "RS", tags: ["Python", "Django", "DSA"] },
    { id: 102, name: "Priya M.", match: "88%", init: "PM", tags: ["React", "UI/UX"] },
    { id: 103, name: "Amit K.", match: "82%", init: "AK", tags: ["C++", "Hackathons"] },
  ];

  // --- HANDLERS ---
  const handleConnect = (buddyId) => {
    // Adding  the buddy ID to the array of sent requests
    setSentRequests([...sentRequests, buddyId]);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>
        
        {/* Only show the image if we are NOT in the buddy view */}
        {!showBuddies && (
          <img src={event.image_url} alt={event.title} className="modal-image" />
        )}
        
        <div className="modal-body">
          
          {/* VIEW 1: STANDARD EVENT DETAILS */}
          {!showBuddies ? (
            <>
              <h2 style={{ fontSize: '24px', marginBottom: '16px', color: '#fff', marginTop: '10px' }}>{event.title}</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: '#cbd5e1', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Clock size={18} color="#3b82f6" /> {event.date}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={18} color="#22c55e" /> {event.location_name}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Navigation size={18} color="#eab308" /> Transit: {event.transit_estimate}
                </div>
              </div>

              {/* The Buddy Banner */}
              <div className="buddy-section">
                <div>
                  <h4 style={{ color: '#fff', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Users size={18} color="#a855f7" /> Find a Buddy
                  </h4>
                  <p style={{ color: '#94a3b8', fontSize: '14px', margin: 0 }}>
                    🔥 {event.potential_buddies_count} people with your exact interests are going.
                  </p>
                </div>
                <button 
                  className="btn-primary" 
                  style={{ background: '#a855f7' }}
                  onClick={() => setShowBuddies(true)} // Switches the view!
                >
                  Opt-in to Connect
                </button>
              </div>

              <button className="btn-primary" style={{ width: '100%', padding: '12px', fontSize: '16px' }}>
                RSVP for this Event
              </button>
            </>
          ) : (
          
          /* 
             VIEW 2: THE BUDDY FINDER LIST*/
            <>
              <div className="buddy-view-header">
                <button className="btn-back" onClick={() => setShowBuddies(false)}>
                  <ArrowLeft size={24} />
                </button>
                <div>
                  <h2 style={{ color: '#fff', margin: 0, fontSize: '20px' }}>Potential Matches</h2>
                  <p style={{ color: '#94a3b8', margin: 0, fontSize: '14px' }}>For {event.title}</p>
                </div>
              </div>

              <div className="buddy-list">
                {mockBuddies.map(buddy => {
                  const isSent = sentRequests.includes(buddy.id);
                  return (
                    <div className="buddy-card" key={buddy.id}>
                      <div className="buddy-info">
                        <div className="buddy-avatar">{buddy.init}</div>
                        <div className="buddy-details">
                          <h4>{buddy.name} <span className="match-badge">{buddy.match} Match</span></h4>
                          <div className="buddy-tags">
                            {buddy.tags.map(tag => (
                              <span key={tag}>#{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      {/* Dynamic Button: Changes based on State */}
                      <button 
                        className={`btn-connect ${isSent ? 'sent' : ''}`}
                        onClick={() => handleConnect(buddy.id)}
                        disabled={isSent}
                      >
                        {isSent ? <><Check size={16}/> Sent</> : 'Connect'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default EventModal;