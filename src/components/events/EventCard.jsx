import React from 'react';
import Card from '../ui/Card';
import EventBadges from './EventBadges';
import EventDetails from './EventDetails';
import EventPricing from './EventPricing';
import EventTags from './EventTags';
import EventActions from './EventActions';

const EventCard = ({ event, onAction }) => {
  return (
    <Card hover className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text line-clamp-1">
              {event.title}
            </h3>
            <EventBadges type={event.type} status={event.status} />
          </div>
          <p className="text-sm text-neutral-600 dark:text-dark-textSecondary mb-3 line-clamp-2">
            {event.description}
          </p>
          
          <EventDetails event={event} />
        </div>
      </div>

      {event.price > 0 && <EventPricing event={event} />}

      <div className="flex items-center justify-between">
        <EventTags tags={event.tags} />
        <EventActions event={event} onAction={onAction} />
      </div>
    </Card>
  );
};

export default EventCard;