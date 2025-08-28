import React from 'react';
import EventCard from './EventCard';

const EventsList = ({ events, onAction }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {events.map((event) => (
        <EventCard 
          key={event.id} 
          event={event}
          onAction={onAction}
        />
      ))}
    </div>
  );
};

export default EventsList;