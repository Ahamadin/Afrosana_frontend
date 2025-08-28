import React, { useState } from 'react';
import EventStats from '../components/events/EventStats';
import EventControls from '../components/events/EventControls';
import EventsList from '../components/events/EventsList';
import EmptyEvents from '../components/events/EmptyEvents';
import CreateEventModal from '../components/events/CreateEventModal';

const Events = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const events = [
    {
      id: 1,
      title: 'Soins de la peau noire : Les essentiels',
      description: 'Webinaire complet sur les spécificités et besoins de la peau noire et métissée.',
      type: 'webinaire',
      date: '2024-11-15',
      time: '18:00',
      duration: 60,
      format: 'online',
      location: null,
      maxParticipants: 100,
      registered: 67,
      price: 25,
      status: 'published',
      tags: ['peau', 'soins', 'routine', 'webinaire']
    },
    {
      id: 2,
      title: 'Atelier cheveux crépus : Techniques de coiffage',
      description: 'Atelier pratique pour apprendre les meilleures techniques de coiffage et d\'entretien.',
      type: 'atelier',
      date: '2024-11-20',
      time: '14:00',
      duration: 120,
      format: 'in-person',
      location: 'Cabinet Dr. Diallo, Paris 15ème',
      maxParticipants: 12,
      registered: 8,
      price: 45,
      status: 'published',
      tags: ['cheveux', 'atelier', 'techniques', 'pratique']
    },
    {
      id: 3,
      title: 'Consultation de groupe : Acné hormonale',
      description: 'Session de groupe pour discuter des causes et traitements de l\'acné hormonale.',
      type: 'consultation-groupe',
      date: '2024-11-25',
      time: '16:30',
      duration: 90,
      format: 'online',
      location: null,
      maxParticipants: 8,
      registered: 6,
      price: 35,
      status: 'published',
      tags: ['acné', 'hormones', 'traitement', 'groupe']
    },
    {
      id: 4,
      title: 'Conférence : Dermatologie préventive',
      description: 'Grande conférence sur l\'importance de la prévention en dermatologie.',
      type: 'conference',
      date: '2024-12-05',
      time: '19:00',
      duration: 180,
      format: 'hybrid',
      location: 'Centre de conférences, La Défense',
      maxParticipants: 200,
      registered: 45,
      price: 0,
      status: 'draft',
      tags: ['dermatologie', 'prévention', 'conférence', 'gratuit']
    }
  ];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = selectedType === 'all' || event.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || event.status === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStats = () => {
    return {
      total: events.length,
      published: events.filter(e => e.status === 'published').length,
      draft: events.filter(e => e.status === 'draft').length,
      totalRegistered: events.reduce((sum, event) => sum + event.registered, 0),
      totalRevenue: events.reduce((sum, event) => sum + (event.registered * event.price), 0)
    };
  };

  const stats = getStats();

  const handleEventAction = (eventId, action) => {
    console.log(`Action ${action} on event ${eventId}`);
    // Ici vous implémenteriez les actions sur les événements
  };

  const handleCreateEvent = (formData) => {
    console.log('Creating event:', formData);
    // Ici vous implémenteriez la logique de création d'événement
  };

  return (
    <div className="space-y-6">
      <EventStats stats={stats} />

      <EventControls
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        onCreateEvent={() => setShowCreateModal(true)}
      />

      {filteredEvents.length > 0 ? (
        <EventsList 
          events={filteredEvents}
          onAction={handleEventAction}
        />
      ) : (
        <EmptyEvents />
      )}

      <CreateEventModal 
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateEvent}
      />
    </div>
  );
};

export default Events;