// TodayAppointments.jsx
import React from 'react';
import { Calendar } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import AppointmentCard from './AppointmentCard';

const TodayAppointments = ({ appointments, setActiveTab }) => {
  const handleViewAllAppointments = () => {
    console.log('Bouton "Voir tous les rendez-vous" cliqué, setActiveTab appelé avec "appointments"');
    setActiveTab('appointments');
  };

  return (
    <Card className="h-fit">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-neutral-900 dark:text-dark-text">
            Rendez-vous d'aujourd'hui
          </h2>
          <p className="text-sm text-neutral-500 dark:text-dark-textSecondary">
            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Calendar className="w-4 h-4" />
          Planning
        </Button>
      </div>
      
      <div className="space-y-4">
        {appointments.map((appointment) => (
          <AppointmentCard key={appointment.id} appointment={appointment} />
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-dark-border">
        <Button variant="ghost" className="w-full" onClick={handleViewAllAppointments}>
          Voir tous les rendez-vous
        </Button>
      </div>
    </Card>
  );
};

export default TodayAppointments;