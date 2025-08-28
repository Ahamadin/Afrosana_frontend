// Teleconsultations.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../config/axiosConfig';
import TeleconsultationStats from '../components/teleconsultations/TeleconsultationStats';
import VideoControls from '../components/teleconsultations/VideoControls';
import QuickActions from '../components/teleconsultations/QuickActions';
import SessionsList from '../components/teleconsultations/SessionsList';
import PlatformIntegration from '../components/teleconsultations/PlatformIntegration';

const Teleconsultations = () => {
  const { user, loading: authLoading, authError } = useAuth();
  const [activeSession, setActiveSession] = useState(null);
  const [controls, setControls] = useState({
    mic: true,
    camera: true,
    screen: false,
  });
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Données par défaut en cas d'absence de téléconsultations
  const defaultSessions = [
    {
      id: 1,
      patient: 'Amina Kone',
      reason: 'Suivi dermatologique',
      date: 'Aujourd\'hui',
      time: '14:30',
      duration: '30 min',
      platform: 'Jitsi Meet',
      status: 'active',
    },
    {
      id: 2,
      patient: 'Fatouma Diop',
      reason: 'Consultation acné',
      date: 'Aujourd\'hui',
      time: '15:30',
      duration: '20 min',
      platform: 'Zoom',
      status: 'scheduled',
    },
    {
      id: 3,
      patient: 'Mariam Tall',
      reason: 'Consultation trichologie',
      date: 'Aujourd\'hui',
      time: '16:00',
      duration: '45 min',
      platform: 'Google Meet',
      status: 'scheduled',
    },
    {
      id: 4,
      patient: 'Aicha Ndiaye',
      reason: 'Suivi traitement',
      date: 'Hier',
      time: '10:00',
      duration: '25 min',
      platform: 'Jitsi Meet',
      status: 'ended',
    },
  ];

  useEffect(() => {
    const fetchSessions = async () => {
      if (authLoading) {
        console.log('Authentification en cours, attente...');
        return;
      }

      if (!user?.id) {
        console.warn('Utilisateur non connecté ou ID manquant:', { user, authError });
        setSessions(defaultSessions);
        setError(authError || 'Veuillez vous connecter pour afficher vos téléconsultations');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        console.log('Fetching teleconsultations for providerId:', user.id);
        const response = await api.get(`/appointments/provider?providerId=${user.id}`);
        const appointments = response.data.data.appointments || [];

        // Filtrer les téléconsultations et formater les données
        const teleconsultations = appointments
          .filter(appt => appt.type === 'teleconsultation')
          .map(appt => {
            const scheduledDate = new Date(appt.scheduledDateTime);
            const todayDate = new Date().toISOString().split('T')[0];
            const isToday = appt.scheduledDateTime.startsWith(todayDate);
            return {
              id: appt.appointmentId,
              patient: `${appt.patient.firstName} ${appt.patient.lastName}`,
              reason: appt.notes || 'Téléconsultation',
              date: isToday
                ? "Aujourd'hui"
                : scheduledDate.toLocaleDateString('fr-FR', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  }),
              time: scheduledDate.toLocaleTimeString('fr-FR', {
                hour: '2-digit',
                minute: '2-digit',
              }),
              duration: `${appt.duration} min`,
              platform: appt.teleconsultation?.videoService || 'Jitsi Meet',
              status: appt.status, // 'pending', 'active', 'ended', etc.
            };
          });

        console.log('Teleconsultations fetched:', teleconsultations);
        setSessions(teleconsultations.length > 0 ? teleconsultations : defaultSessions);
        setError(teleconsultations.length === 0 ? 'Aucune téléconsultation trouvée' : null);
      } catch (error) {
        console.error('Erreur lors de la récupération des téléconsultations:', {
          message: error.message,
          response: error.response?.data,
          status: error.response?.status,
        });
        setError('Impossible de charger les téléconsultations. Veuillez réessayer plus tard.');
        setSessions(defaultSessions);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSessions();
  }, [user?.id, authLoading, authError]);

  const handleSessionAction = (sessionId, action) => {
    const session = sessions.find(s => s.id === sessionId);

    switch (action) {
      case 'start':
      case 'join':
        setActiveSession(sessionId);
        console.log(`${action} session ${sessionId}`);
        break;
      case 'end':
        setActiveSession(null);
        console.log(`End session ${sessionId}`);
        break;
      default:
        console.log(`Action ${action} on session ${sessionId}`);
    }
  };

  const handleControlChange = (control, value) => {
    setControls(prev => ({
      ...prev,
      [control]: value,
    }));
  };

  const getStats = () => {
    return {
      today: sessions.filter(s => s.date === "Aujourd'hui").length,
      active: sessions.filter(s => s.status === 'active').length,
      scheduled: sessions.filter(s => s.status === 'scheduled' || s.status === 'pending').length,
      completed: sessions.filter(s => s.status === 'ended').length,
    };
  };

  const stats = getStats();

  if (isLoading || authLoading) {
    return <div className="min-h-screen flex items-center justify-center">Chargement...</div>;
  }

  if (error) {
    return (
      <div className="space-y-6">
        <p className="text-center text-error-600 dark:text-error-400">{error}</p>
        <TeleconsultationStats stats={stats} />
        <VideoControls
          isActive={activeSession !== null}
          controls={controls}
          onControlChange={handleControlChange}
        />
        <QuickActions />
        <SessionsList sessions={sessions} onAction={handleSessionAction} />
        <PlatformIntegration />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <TeleconsultationStats stats={stats} />
      <VideoControls
        isActive={activeSession !== null}
        controls={controls}
        onControlChange={handleControlChange}
      />
      <QuickActions />
      <SessionsList sessions={sessions} onAction={handleSessionAction} />
      <PlatformIntegration />
    </div>
  );
};

export default Teleconsultations;