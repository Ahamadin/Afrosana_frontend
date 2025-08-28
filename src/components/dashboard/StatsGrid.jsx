import React, { useState, useEffect } from 'react';
import { Calendar, Users, Euro, Star } from 'lucide-react';
import StatCard from './StatCard';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../config/axiosConfig';

const StatsGrid = () => {
  const { user, loading: authLoading } = useAuth();
  const [stats, setStats] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Données par défaut pour les statistiques
  const defaultStats = [
    {
      icon: Calendar,
      title: "RDV aujourd'hui",
      value: "0",
      change: "0%",
      color: "bg-info-500",
      description: "0 en présentiel, 0 téléconsult",
      type: "appointments",
    },
    {
      icon: Users,
      title: "Patients ce mois",
      value: "0",
      change: "0%",
      color: "bg-success-500",
      description: "0 nouveaux patients",
      type: "patients",
    },
    {
      icon: Euro,
      title: "Revenus mensuels",
      value: "€0",
      change: "0%",
      color: "bg-warning-500",
      description: "Objectif: €0",
      type: "revenue",
    },
    {
      icon: Star,
      title: "Note moyenne",
      value: "0.0",
      change: "0.0",
      color: "bg-primary-500",
      description: "0 avis patients",
      type: "rating",
    },
  ];

  // Mapping des types de statistiques aux icônes
  const iconMap = {
    appointments: Calendar,
    patients: Users,
    revenue: Euro,
    rating: Star,
  };

  useEffect(() => {
    const fetchStats = async () => {
      // Attendre que l'authentification soit terminée
      if (authLoading) {
        return;
      }

      // Vérifier si l'utilisateur est connecté
      if (!user?.id) {
        console.warn('Utilisateur non connecté ou ID manquant:', { user });
        setStats(defaultStats);
        setIsLoading(false);
        setError('Utilisateur non connecté');
        return;
      }

      try {
        setIsLoading(true);
        // Fetch appointments for the connected provider
        console.log('Fetching appointments for providerId:', user.id);
        const response = await api.get(`/appointments/provider?providerId=${user.id}`);
        const appointments = response.data.data.appointments || [];

        // Calculate stats
        const todayDate = new Date().toISOString().split('T')[0];
        const todayCount = appointments.filter(appt => 
          appt.scheduledDateTime.startsWith(todayDate)
        ).length;

        const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1)
          .toISOString()
          .split('T')[0];
        const patientsThisMonth = [
          ...new Set(
            appointments
              .filter(appt => appt.scheduledDateTime >= monthStart)
              .map(appt => appt.patientId)
          ),
        ].length;

        const monthlyRevenue = appointments
          .filter(appt => appt.scheduledDateTime >= monthStart)
          .reduce((sum, appt) => sum + parseFloat(appt.price || 0), 0)
          .toFixed(2);

        // Note moyenne (non disponible dans l'API actuelle)
        const averageRating = 'N/A';

        const calculatedStats = [
          {
            icon: Calendar,
            title: "RDV aujourd'hui",
            value: todayCount.toString(),
            change: todayCount > 0 ? `+${todayCount}` : '0%',
            color: 'bg-info-500',
            description: `${
              appointments.filter(appt => appt.scheduledDateTime.startsWith(todayDate) && appt.type === 'consultation').length
            } en présentiel, ${
              appointments.filter(appt => appt.scheduledDateTime.startsWith(todayDate) && appt.type === 'teleconsultation').length
            } téléconsult`,
            type: 'appointments',
          },
          {
            icon: Users,
            title: 'Patients ce mois',
            value: patientsThisMonth.toString(),
            change: patientsThisMonth > 0 ? `+${patientsThisMonth}` : '0%',
            color: 'bg-success-500',
            description: `${patientsThisMonth} patients uniques`,
            type: 'patients',
          },
          {
            icon: Euro,
            title: 'Revenus mensuels',
            value: `€${monthlyRevenue}`,
            change: monthlyRevenue > 0 ? `+${((monthlyRevenue / 4000) * 100).toFixed(0)}%` : '0%',
            color: 'bg-warning-500',
            description: 'Objectif: €4,000',
            type: 'revenue',
          },
          {
            icon: Star,
            title: 'Note moyenne',
            value: averageRating,
            change: 'N/A',
            color: 'bg-primary-500',
            description: 'Aucun avis disponible',
            type: 'rating',
          },
        ];

        setStats(calculatedStats);
        setError(null);
      } catch (error) {
        console.error('Erreur lors de la récupération des statistiques:', error);
        setError('Impossible de charger les statistiques.');
        setStats(defaultStats);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [user?.id, authLoading]);

  if (isLoading || authLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, index) => (
          <div key={index} className="animate-pulse bg-neutral-200 dark:bg-dark-card h-32 rounded-lg"></div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {defaultStats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
};

export default StatsGrid;