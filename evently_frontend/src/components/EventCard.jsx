import React from 'react';
import { Bus, Clock, Users } from 'lucide-react';

// NEW: Added onClick to the props
const EventCard = ({ event, onClick }) => {
  const {
    title,
    image_url,
    date,
    registration_deadline,
    transit_estimate,
    potential_buddies_count
  } = event;

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit'
  }).format(new Date(date));

  const isUrgent = () => {
    const deadlineDate = new Date(registration_deadline).getTime();
    const currentDate = new Date().getTime();
    const threeDaysInMs = 3 * 24 * 60 * 60 * 1000;
    
    return (deadlineDate - currentDate > 0) && (deadlineDate - currentDate <= threeDaysInMs);
  };

  return (
    // NEW: Added onClick and a pointer cursor to the main container
    <div className="event-card" onClick={onClick} style={{ cursor: 'pointer' }}>
      <div className="card-image-wrapper">
        <img src={image_url} alt={title} className="card-image" loading="lazy" />
        {isUrgent() && (
          <div className="urgency-badge">
            <Clock size={12} /> Closing Soon
          </div>
        )}
      </div>
      
      <div className="card-content">
        <div className="card-date">{formattedDate}</div>
        <h3 className="card-title">{title}</h3>
        
        <div className="card-footer">
          <div className="transit-info">
            <Bus size={14} />
            <span>{transit_estimate}</span>
          </div>
          
          <div className="buddies-info" title="Potential Buddies">
            <Users size={14} />
            <span>{potential_buddies_count}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;