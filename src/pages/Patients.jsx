import React, { useState, useEffect } from 'react';
import api from '../config/axiosConfig'; // Votre instance axios configurée
import { useAuth } from '../contexts/AuthContext'; // Importer le contexte d'authentification
import PatientStats from '../components/patients/PatientStats';
import PatientControls from '../components/patients/PatientControls';
import PatientsList from '../components/patients/PatientsList';
import EmptyPatients from '../components/patients/EmptyPatients';
import PatientDetailModal from '../components/patients/PatientDetailModal';

const Patients = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user, isAuthenticated } = useAuth(); // Récupérer l'utilisateur connecté

  useEffect(() => {
    const fetchPatients = async () => {
      if (!isAuthenticated || !user || user.userType !== 'health_professional') {
        setError('Utilisateur non authentifié ou non autorisé');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        // Requête vers l'API pour récupérer les rendez-vous du professionnel
        const response = await api.get('/appointments/provider');

        // Extraire et dédupliquer les patients des rendez-vous
        const appointments = response.data.data.appointments;
        const seenPatientIds = new Set();
        const uniquePatients = [];

        appointments.forEach(appointment => {
          const patient = appointment.patient;
          if (!seenPatientIds.has(patient.userId)) {
            seenPatientIds.add(patient.userId);

            // Calculer l'âge à partir de dateOfBirth
            const dob = patient.dateOfBirth ? new Date(patient.dateOfBirth) : null;
            const age = dob
              ? Math.floor((new Date() - dob) / (1000 * 60 * 60 * 24 * 365.25))
              : null;

            // Mapper les données du patient pour correspondre à la structure du frontend
            uniquePatients.push({
              id: patient.userId,
              name: `${patient.firstName} ${patient.lastName}`,
              age: age || 'Inconnu', // Simulé
              gender: 'Inconnu', // À ajouter dans la table users ou une table PatientProfile
              phone: patient.phoneNumber || 'Non fourni',
              email: patient.email,
              status: patient.isActive ? 'active' : 'inactive',
              vip: false, // À ajouter dans la table users ou une table PatientProfile
              totalConsultations: appointments.filter(
                app => app.patientId === patient.userId
              ).length, // Compter les rendez-vous pour ce patient
              lastVisit: appointment.scheduledDateTime
                ? new Date(appointment.scheduledDateTime).toLocaleDateString('fr-FR')
                : 'Inconnu',
              recentConsultations: appointments
                .filter(app => app.patientId === patient.userId)
                .map(app => ({
                  date: new Date(app.scheduledDateTime).toLocaleDateString('fr-FR'),
                  reason: app.notes || 'Consultation',
                  type: app.type === 'teleconsultation' ? 'Téléconsult' : 'Cabinet',
                })),
              conditions: [], // À ajouter dans une table PatientProfile
              allergies: [], // À ajouter dans une table PatientProfile
            });
          }
        });

        setPatients(uniquePatients);
        setLoading(false);
      } catch (err) {
        setError(
          err.response?.data?.message || 'Erreur lors de la récupération des patients'
        );
        setLoading(false);
      }
    };

    fetchPatients();
  }, [isAuthenticated, user]);

  const filteredPatients = patients.filter(patient => {
    const matchesSearch =
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || patient.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const getStats = () => {
    return {
      total: patients.length,
      active: patients.filter(p => p.status === 'active').length,
      vip: patients.filter(p => p.vip).length,
      newThisMonth: patients.filter(p => {
        const lastVisitDate = new Date(p.lastVisit);
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        return (
          lastVisitDate.getMonth() === currentMonth &&
          lastVisitDate.getFullYear() === currentYear
        );
      }).length,
    };
  };

  const stats = getStats();

  const handlePatientAction = (patient, action) => {
    if (action === 'view') {
      setSelectedPatient(patient);
    }
    console.log(`Action ${action} on patient ${patient.id}`);
  };

  if (loading) {
    return <div>Chargement des patients...</div>;
  }

  if (error) {
    return <div>Erreur : {error}</div>;
  }

  return (
    <div className="space-y-6">
      <PatientStats stats={stats} />

      <PatientControls
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
      />

      {filteredPatients.length > 0 ? (
        <PatientsList patients={filteredPatients} onAction={handlePatientAction} />
      ) : (
        <EmptyPatients />
      )}

      <PatientDetailModal
        patient={selectedPatient}
        isOpen={selectedPatient !== null}
        onClose={() => setSelectedPatient(null)}
      />
    </div>
  );
};

export default Patients;