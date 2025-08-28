// Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../config/axiosConfig';
import WelcomeSection from '../components/dashboard/WelcomeSection';
import StatsGrid from '../components/dashboard/StatsGrid';
import TodayAppointments from '../components/dashboard/TodayAppointments';
import RecentActivity from '../components/dashboard/RecentActivity';
import QuickActions from '../components/dashboard/QuickActions';
import PerformanceCard from '../components/dashboard/PerformanceCard';
import { Calendar, Users, Euro, Star } from 'lucide-react';

const Dashboard = ({ setActiveTab }) => {
  const { user, loading: authLoading } = useAuth();
  const [todayAppointments, setTodayAppointments] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [performanceMetrics, setPerformanceMetrics] = useState([]);
  const [stats, setStats] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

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

  useEffect(() => {
    const fetchData = async () => {
      if (authLoading || !user?.id) {
        console.warn('Utilisateur non connecté ou authentification en cours:', { user, authLoading });
        setStats(defaultStats);
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        console.log('Fetching appointments for providerId:', user.id);
        const response = await api.get(`/appointments/provider?providerId=${user.id}`);
        const appointments = response.data.data.appointments || [];

        // Format today's appointments
        const todayDate = new Date().toISOString().split('T')[0];
        const todayAppointmentsData = appointments
          .filter(appt => appt.scheduledDateTime.startsWith(todayDate))
          .map(appt => ({
            id: appt.appointmentId,
            patient: `${appt.patient.firstName} ${appt.patient.lastName}`,
            reason: appt.notes || 'Consultation',
            time: new Date(appt.scheduledDateTime).toLocaleTimeString('fr-FR', {
              hour: '2-digit',
              minute: '2-digit',
            }),
            duration: `${appt.duration} min`,
            type: appt.type,
          }));

        setTodayAppointments(todayAppointmentsData);

        // Calculate stats
        const todayCount = todayAppointmentsData.length;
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

        // Simulate recent activities
        const recentActivitiesData = appointments
          .slice(0, 4)
          .map(appt => ({
            type: 'appointment',
            text: `Nouveau RDV avec ${appt.patient.firstName} ${appt.patient.lastName}`,
            time: new Date(appt.createdAt).toLocaleTimeString('fr-FR', {
              hour: '2-digit',
              minute: '2-digit',
            }),
            status: appt.status === 'pending' ? 'new' : 'info',
          }));
        setRecentActivities(recentActivitiesData);

        // Simulate performance metrics
        setPerformanceMetrics([
          {
            label: 'Taux de satisfaction',
            value: 98,
            color: 'bg-success-500',
          },
          {
            label: 'Taux de présence',
            value: 85,
            color: 'bg-warning-500',
          },
          {
            label: 'Réservations',
            value: todayCount,
            color: 'bg-primary-500',
          },
        ]);
      } catch (err) {
        console.error('Erreur lors de la récupération des données:', err);
        setStats(defaultStats);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [user?.id, authLoading, setActiveTab]);

  if (isLoading || authLoading) {
    return <div className="min-h-screen flex items-center justify-center">Chargement...</div>;
  }

  console.log('Rendering Dashboard, setActiveTab:', typeof setActiveTab);

  return (
    <div className="space-y-8">
      <WelcomeSection />
      <StatsGrid stats={stats} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <TodayAppointments appointments={todayAppointments} setActiveTab={setActiveTab} />
        <RecentActivity activities={recentActivities} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <QuickActions />
        <PerformanceCard metrics={performanceMetrics} />
      </div>
    </div>
  );
};

export default Dashboard;