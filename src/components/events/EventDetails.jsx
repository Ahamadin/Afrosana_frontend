import React from 'react';
import { Calendar, Clock, Users, MapPin, Video } from 'lucide-react';

const EventDetails = ({ event }) => {
  return (
    <div className="grid grid-cols-2 gap-4 text-sm text-neutral-500 dark:text-dark-textSecondary mb-4">
      <div className="flex items-center">
        <Calendar className="w-4 h-4 mr-2" />
        <span>{event.date}</span>
      </div>
      <div className="flex items-center">
        <Clock className="w-4 h-4 mr-2" />
        <span>{event.time}</span>
      </div>
      <div className="flex items-center">
        <Users className="w-4 h-4 mr-2" />
        <span>{event.registered}/{event.maxParticipants} inscrits</span>
      </div>
      <div className="flex items-center">
        {event.format === 'online' ? (
          <Video className="w-4 h-4 mr-2" />
        ) : (
          <MapPin className="w-4 h-4 mr-2" />
        )}
        <span>{event.format === 'online' ? 'En ligne' : event.location}</span>
      </div>
    </div>
  );
};

export default EventDetails;