// Analytics.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../config/axiosConfig';
import AnalyticsControls from '../components/analytics/AnalyticsControls';
import KeyMetrics from '../components/analytics/KeyMetrics';
import RevenueTrend from '../components/analytics/RevenueTrend';
import TopServices from '../components/analytics/TopServices';
import AppointmentTypes from '../components/analytics/AppointmentTypes';
import PatientDemographics from '../components/analytics/PatientDemographics';
import PerformanceIndicators from '../components/analytics/PerformanceIndicators';
import InsightsRecommendations from '../components/analytics/InsightsRecommendations';

const Analytics = () => {
  const { user, loading: authLoading, authError } = useAuth();
  const [timeRange, setTimeRange] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('appointments');
  const [metrics, setMetrics] = useState(null);
  const [topServices, setTopServices] = useState([]);
  const [appointmentsByType, setAppointmentsByType] = useState([]);
  const [monthlyRevenue, setMonthlyRevenue] = useState([]);
  const [patientDemographics, setPatientDemographics] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Messages informatifs par défaut au lieu de données statiques
  const defaultMetrics = {
    appointments: {
      total: 0,
      change: 'N/A',
      changeType: 'neutral',
      description: 'Aucune donnée disponible',
    },
    patients: {
      total: 0,
      change: 'N/A',
      changeType: 'neutral',
      description: 'Aucune donnée disponible',
    },
    revenue: {
      total: '€0',
      change: 'N/A',
      changeType: 'neutral',
      description: 'Aucune donnée disponible',
    },
    satisfaction: {
      total: 'N/A',
      change: 'N/A',
      changeType: 'neutral',
      description: 'Données non disponibles',
    },
  };

  const defaultTopServices = [
    { 
      service: 'Aucun service enregistré', 
      count: 0, 
      percentage: 0, 
      revenue: 0,
      isPlaceholder: true 
    }
  ];

  const defaultAppointmentsByType = [
    { 
      type: 'Aucun rendez-vous enregistré', 
      count: 0, 
      percentage: 0,
      isPlaceholder: true 
    }
  ];

  const defaultMonthlyRevenue = [
    { month: 'Jan', revenue: 0 },
    { month: 'Fév', revenue: 0 },
    { month: 'Mar', revenue: 0 },
    { month: 'Avr', revenue: 0 },
    { month: 'Mai', revenue: 0 },
    { month: 'Juin', revenue: 0 },
  ];

  const defaultPatientDemographics = [
    { 
      ageGroup: 'Aucune donnée patient', 
      count: 0, 
      percentage: 0,
      isPlaceholder: true 
    }
  ];

  useEffect(() => {
    const fetchAnalyticsData = async () => {
      if (authLoading) {
        console.log('Authentification en cours, attente...');
        return;
      }

      if (!user?.id) {
        console.warn('Utilisateur non connecté ou ID manquant:', { user, authError });
        setMetrics(defaultMetrics);
        setTopServices(defaultTopServices);
        setAppointmentsByType(defaultAppointmentsByType);
        setMonthlyRevenue(defaultMonthlyRevenue);
        setPatientDemographics(defaultPatientDemographics);
        setError(authError || 'Veuillez vous connecter pour afficher les analyses');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        console.log('Fetching analytics data for providerId:', user.id);
        const response = await api.get(`/appointments/provider?providerId=${user.id}`);
        const appointments = response.data.data.appointments || [];

        // Filtrer les rendez-vous selon timeRange
        const now = new Date();
        let startDate;
        switch (timeRange) {
          case '7d':
            startDate = new Date(now.setDate(now.getDate() - 7));
            break;
          case '30d':
            startDate = new Date(now.setDate(now.getDate() - 30));
            break;
          case '90d':
            startDate = new Date(now.setDate(now.getDate() - 90));
            break;
          default:
            startDate = new Date(0); // Toutes les données
        }
        const filteredAppointments = appointments.filter(
          appt => new Date(appt.scheduledDateTime) >= startDate
        );

        // Calculer les métriques
        const totalAppointments = filteredAppointments.length;
        const uniquePatients = [
          ...new Set(filteredAppointments.map(appt => appt.patientId)),
        ].length;
        const totalRevenue = filteredAppointments
          .reduce((sum, appt) => sum + parseFloat(appt.price || 0), 0)
          .toFixed(2);
        const previousPeriodAppointments = appointments.filter(
          appt =>
            new Date(appt.scheduledDateTime) < startDate &&
            new Date(appt.scheduledDateTime) >=
              new Date(startDate.getTime() - (now - startDate))
        ).length;
        const appointmentChange =
          previousPeriodAppointments > 0
            ? (
                ((totalAppointments - previousPeriodAppointments) /
                  previousPeriodAppointments) *
                100
              ).toFixed(0)
            : 0;

        const calculatedMetrics = {
          appointments: {
            total: totalAppointments,
            change: `${appointmentChange >= 0 ? '+' : ''}${appointmentChange}%`,
            changeType: appointmentChange >= 0 ? 'increase' : 'decrease',
            description: 'vs période précédente',
          },
          patients: {
            total: uniquePatients,
            change: '+0%', // À ajuster si données historiques disponibles
            changeType: 'increase',
            description: 'nouveaux patients',
          },
          revenue: {
            total: `€${parseFloat(totalRevenue).toLocaleString('fr-FR')}`,
            change: '+0%', // À ajuster si données historiques disponibles
            changeType: 'increase',
            description: 'revenus mensuels',
          },
          satisfaction: {
            total: 'N/A', // Pas de données dans l'API
            change: 'N/A',
            changeType: 'neutral',
            description: 'note moyenne',
          },
        };

        // Calculer les top services (basé sur notes ou type)
        const serviceCounts = filteredAppointments.reduce((acc, appt) => {
          const service = appt.notes || appt.type || 'Non spécifié';
          acc[service] = acc[service] || { count: 0, revenue: 0 };
          acc[service].count += 1;
          acc[service].revenue += parseFloat(appt.price || 0);
          return acc;
        }, {});
        const calculatedTopServices = Object.entries(serviceCounts)
          .map(([service, data]) => ({
            service,
            count: data.count,
            percentage: totalAppointments
              ? ((data.count / totalAppointments) * 100).toFixed(0)
              : 0,
            revenue: data.revenue.toFixed(2),
          }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 4);

        // Calculer les types de rendez-vous
        const typeCounts = filteredAppointments.reduce((acc, appt) => {
          const type =
            appt.type === 'teleconsultation'
              ? 'Téléconsultation'
              : appt.type === 'consultation'
              ? 'Consultation cabinet'
              : 'Suivi';
          acc[type] = acc[type] || { count: 0 };
          acc[type].count += 1;
          return acc;
        }, {});
        const calculatedAppointmentsByType = Object.entries(typeCounts)
          .map(([type, data]) => ({
            type,
            count: data.count,
            percentage: totalAppointments
              ? ((data.count / totalAppointments) * 100).toFixed(0)
              : 0,
          }))
          .sort((a, b) => b.count - a.count);

        // Calculer les revenus mensuels (6 derniers mois)
        const sixMonthsAgo = new Date(now.setMonth(now.getMonth() - 6));
        const monthlyRevenueData = [];
        for (let i = 0; i < 6; i++) {
          const monthDate = new Date(sixMonthsAgo.getFullYear(), sixMonthsAgo.getMonth() + i);
          const monthKey = monthDate.toLocaleString('fr-FR', { month: 'short' });
          const monthRevenue = filteredAppointments
            .filter(
              appt =>
                new Date(appt.scheduledDateTime).getMonth() === monthDate.getMonth() &&
                new Date(appt.scheduledDateTime).getFullYear() === monthDate.getFullYear()
            )
            .reduce((sum, appt) => sum + parseFloat(appt.price || 0), 0)
            .toFixed(2);
          monthlyRevenueData.push({ month: monthKey, revenue: parseFloat(monthRevenue) });
        }

        // Calculer la démographie des patients
        const ageGroups = {
          '18-25': 0,
          '26-35': 0,
          '36-45': 0,
          '46+': 0,
        };
        const uniquePatientIds = new Set();
        filteredAppointments.forEach(appt => {
          if (!uniquePatientIds.has(appt.patientId)) {
            uniquePatientIds.add(appt.patientId);
            const birthDate = new Date(appt.patient.dateOfBirth);
            const age = new Date().getFullYear() - birthDate.getFullYear();
            if (age >= 18 && age <= 25) ageGroups['18-25'] += 1;
            else if (age >= 26 && age <= 35) ageGroups['26-35'] += 1;
            else if (age >= 36 && age <= 45) ageGroups['36-45'] += 1;
            else if (age >= 46) ageGroups['46+'] += 1;
          }
        });
        const totalPatients = uniquePatientIds.size;
        const calculatedPatientDemographics = Object.entries(ageGroups)
          .map(([ageGroup, count]) => ({
            ageGroup,
            count,
            percentage: totalPatients ? ((count / totalPatients) * 100).toFixed(0) : 0,
          }))
          .filter(group => group.count > 0);

        console.log('Analytics data calculated:', {
          metrics: calculatedMetrics,
          topServices: calculatedTopServices,
          appointmentsByType: calculatedAppointmentsByType,
          monthlyRevenue: monthlyRevenueData,
          patientDemographics: calculatedPatientDemographics,
        });

        setMetrics(calculatedMetrics);
        setTopServices(
          calculatedTopServices.length > 0 ? calculatedTopServices : defaultTopServices
        );
        setAppointmentsByType(
          calculatedAppointmentsByType.length > 0
            ? calculatedAppointmentsByType
            : defaultAppointmentsByType
        );
        setMonthlyRevenue(
          monthlyRevenueData.some(data => data.revenue > 0)
            ? monthlyRevenueData
            : defaultMonthlyRevenue
        );
        setPatientDemographics(
          calculatedPatientDemographics.length > 0
            ? calculatedPatientDemographics
            : defaultPatientDemographics
        );
        setError(null);
      } catch (error) {
        console.error('Erreur lors de la récupération des données analytiques:', {
          message: error.message,
          response: error.response?.data,
          status: error.response?.status,
        });
        setError('Impossible de charger les données analytiques.');
        setMetrics(defaultMetrics);
        setTopServices(defaultTopServices);
        setAppointmentsByType(defaultAppointmentsByType);
        setMonthlyRevenue(defaultMonthlyRevenue);
        setPatientDemographics(defaultPatientDemographics);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalyticsData();
  }, [user?.id, authLoading, authError, timeRange]);

  const handleMetricChange = metric => {
    setSelectedMetric(metric);
  };

  if (isLoading || authLoading) {
    return <div className="min-h-screen flex items-center justify-center">Chargement...</div>;
  }

  if (error) {
    return (
      <div className="space-y-6">
        <p className="text-center text-error-600 dark:text-error-400">{error}</p>
        <AnalyticsControls
          timeRange={timeRange}
          setTimeRange={setTimeRange}
          selectedMetric={selectedMetric}
          setSelectedMetric={handleMetricChange}
        />
        <KeyMetrics metrics={metrics} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RevenueTrend data={monthlyRevenue} />
          <TopServices data={topServices} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <AppointmentTypes data={appointmentsByType} />
          <PatientDemographics data={patientDemographics} />
          <PerformanceIndicators />
        </div>
        <InsightsRecommendations />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AnalyticsControls
        timeRange={timeRange}
        setTimeRange={setTimeRange}
        selectedMetric={selectedMetric}
        setSelectedMetric={handleMetricChange}
      />
      <KeyMetrics metrics={metrics} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueTrend data={monthlyRevenue} />
        <TopServices data={topServices} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <AppointmentTypes data={appointmentsByType} />
        <PatientDemographics data={patientDemographics} />
        <PerformanceIndicators />
      </div>
      <InsightsRecommendations />
    </div>
  );
};

export default Analytics;