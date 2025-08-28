import React, { useState, useEffect } from 'react';
import api from '../config/axiosConfig'; 
import { useAuth } from '../contexts/AuthContext'; 
import AppointmentStats from '../components/appointments/AppointmentStats';
import AppointmentControls from '../components/appointments/AppointmentControls';
import AppointmentsList from '../components/appointments/AppointmentsList';
import EmptyAppointments from '../components/appointments/EmptyAppointments';

const Appointments = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState('all');
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!isAuthenticated || !user || user.userType !== 'health_professional') {
        setError('Utilisateur non authentifié ou non autorisé');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await api.get('/appointments/provider');
        const mappedAppointments = response.data.data.appointments.map(appointment => {
          const scheduledDateTime = new Date(appointment.scheduledDateTime);
          const today = new Date();
          const tomorrow = new Date(today);
          tomorrow.setDate(today.getDate() + 1);

          const isToday = scheduledDateTime.toDateString() === today.toDateString();
          const isTomorrow = scheduledDateTime.toDateString() === tomorrow.toDateString();
          const dateLabel = isToday ? "Aujourd'hui" : isTomorrow ? 'Demain' : scheduledDateTime.toLocaleDateString('fr-FR');

          return {
            id: appointment.appointmentId,
            patient: `${appointment.patient.firstName} ${appointment.patient.lastName}`,
            reason: appointment.notes || 'Consultation',
            date: dateLabel,
            time: scheduledDateTime.toLocaleTimeString('fr-FR', {
              hour: '2-digit',
              minute: '2-digit',
            }),
            duration: `${appointment.duration} min`,
            price: parseFloat(appointment.price) || 0,
            type: appointment.type,
            status: appointment.status,
            notes: appointment.notes || '',
          };
        });

        setAppointments(mappedAppointments);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Erreur lors de la récupération des rendez-vous');
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [isAuthenticated, user]);

  const handleAppointmentAction = async (appointmentId, action) => {
    try {
      // Déterminer l'URL et le statut en fonction de l'action
      const endpoint = action === 'confirm' ? `/appointments/${appointmentId}/confirm` : `/appointments/${appointmentId}/cancel`;
      const status = action === 'confirm' ? 'confirmed' : 'cancelled';

      // Envoyer la requête PATCH
      await api.patch(endpoint, { status });

      // Mettre à jour l'état local des rendez-vous
      setAppointments(prevAppointments =>
        prevAppointments.map(appointment =>
          appointment.id === appointmentId
            ? { ...appointment, status }
            : appointment
        )
      );

      // Optionnel : Afficher une notification de succès
      console.log(`Rendez-vous ${action === 'confirm' ? 'confirmé' : 'annulé'} avec succès`);
    } catch (err) {
      const errorMessage = err.response?.data?.message || `Erreur lors de l'action ${action} sur le rendez-vous`;
      setError(errorMessage);
      console.error(errorMessage);
    }
  };

  const filterAppointments = () => {
    let filtered = appointments;

    if (selectedFilter !== 'all') {
      filtered = filtered.filter(apt => apt.status === selectedFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(apt =>
        apt.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.reason.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedDate !== 'all') {
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);

      filtered = filtered.filter(apt => {
        if (selectedDate === 'today') {
          return apt.date === "Aujourd'hui";
        } else if (selectedDate === 'tomorrow') {
          return apt.date === 'Demain';
        } else if (selectedDate === 'week') {
          const weekStart = new Date(today);
          weekStart.setDate(today.getDate() - today.getDay());
          const weekEnd = new Date(weekStart);
          weekEnd.setDate(weekStart.getDate() + 6);
          const aptDate = new Date(apt.date.split('/').reverse().join('-'));
          return aptDate >= weekStart && aptDate <= weekEnd;
        } else if (selectedDate === 'month') {
          const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
          const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
          const aptDate = new Date(apt.date.split('/').reverse().join('-'));
          return aptDate >= monthStart && aptDate <= monthEnd;
        }
        return true;
      });
    }

    return filtered;
  };

  const getStatusStats = () => {
    return {
      all: appointments.length,
      confirmed: appointments.filter(a => a.status === 'confirmed').length,
      pending: appointments.filter(a => a.status === 'pending').length,
      completed: appointments.filter(a => a.status === 'completed').length,
      cancelled: appointments.filter(a => a.status === 'cancelled').length,
    };
  };

  const stats = getStatusStats();
  const filteredAppointments = filterAppointments();

  if (loading) {
    return <div>Chargement des rendez-vous...</div>;
  }

  if (error) {
    return (
      <div className="text-red-500 text-center">
        Erreur : {error}
        <button
          onClick={() => setError(null)} // Réinitialiser l'erreur et réessayer
          className="ml-2 underline"
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AppointmentStats stats={stats} />
      <AppointmentControls
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedFilter={selectedFilter}
        setSelectedFilter={setSelectedFilter}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />
      {filteredAppointments.length > 0 ? (
        <AppointmentsList
          appointments={filteredAppointments}
          onAction={handleAppointmentAction}
        />
      ) : (
        <EmptyAppointments />
      )}
    </div>
  );
};

export default Appointments;