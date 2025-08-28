import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../config/axiosConfig';
import ProfileHeader from '../components/profile/ProfileHeader';
import ProfileBio from '../components/profile/ProfileBio';
import ProfilePricing from '../components/profile/ProfilePricing';
import ProfileCertifications from '../components/profile/ProfileCertifications';
import ProfileContact from '../components/profile/ProfileContact';
import ProfileAvailability from '../components/profile/ProfileAvailability';
import ProfileVisibility from '../components/profile/ProfileVisibility';
import EditProfileModal from '../components/profile/EditProfileModal';

const Profile = () => {
  const { user, fetchProfile } = useAuth();
  const [showEditModal, setShowEditModal] = useState(false);
  const [profileVisibility, setProfileVisibility] = useState({
    public: true,
    searchResults: true,
    contact: false,
    stats: true
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Données statiques pour les sections non liées au profil (à conserver telles quelles)
  const staticProfileData = {
    stats: {
      patients: 145,
      consultations: 423,
      experience: 8
    },
    bio: 'Dermatologue passionnée par les soins spécifiques aux peaux noires et métissées. Je propose des consultations personnalisées pour traiter l\'acné, l\'hyperpigmentation, et les troubles capillaires. Mon approche holistique combine expertise médicale et compréhension culturelle pour offrir les meilleurs soins à ma patientèle.',
    specializations: ['Acné', 'Hyperpigmentation', 'Trichologie', 'Peau noire'],
    pricing: {
      consultation: 80,
      teleconsultation: 60,
      followUp: 50
    },
    availability: {
      nextSlot: '15 Nov 2024, 14:30',
      weeklyHours: 32,
      responseTime: '< 2h'
    },
    certifications: [
      'Diplôme de Docteur en Médecine',
      'Spécialisation Dermatologie',
      'Formation Trichologie Avancée'
    ]
  };

  // Récupérer le profil au chargement
  useEffect(() => {
    const loadProfile = async () => {
      try {
        await fetchProfile();
      } catch (err) {
        setError(err.message || 'Erreur lors du chargement du profil');
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [fetchProfile]);

  // Gérer la sauvegarde du profil
  const handleSaveProfile = async (formData) => {
    try {
      const response = await api.put('/users/profile', formData);
      await fetchProfile(); // Rafraîchir les données après mise à jour
      setShowEditModal(false);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Erreur lors de la mise à jour du profil');
    }
  };

  const handleVisibilityToggle = (key) => {
    setProfileVisibility((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Chargement...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center">{error}</div>;
  }

  // Combiner les données utilisateur dynamiques avec les données statiques
  const profile = {
    name: `Dr. ${user?.firstName || ''} ${user?.lastName || ''}`,
    initials: `${user?.firstName?.charAt(0) || 'U'}${user?.lastName?.charAt(0) || 'U'}`,
    specialty: user?.specialty?.join(', ') || 'Non spécifié',
    location: user?.country || 'Non spécifié',
    rating: 4.9, // Statique, car non fourni par l'API
    reviews: 127, // Statique, car non fourni par l'API
    stats: staticProfileData.stats,
    contact: {
      phone: user?.phoneNumber || 'Non spécifié',
      email: user?.email || 'Non spécifié',
      website: 'https://drf-diallo-dermatologie.fr' // Statique
    },
    bio: staticProfileData.bio,
    languages: user?.preferredLanguage ? [user.preferredLanguage] : ['Non spécifié'],
    specializations: staticProfileData.specializations,
    pricing: staticProfileData.pricing,
    availability: staticProfileData.availability,
    certifications: staticProfileData.certifications
  };

  return (
    <div className="space-y-6">
      <ProfileHeader profile={profile} onEdit={() => setShowEditModal(true)} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <ProfileBio profile={profile} />
          <ProfilePricing pricing={profile.pricing} />
          <ProfileCertifications certifications={profile.certifications} />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <ProfileContact contact={profile.contact} />
          <ProfileAvailability availability={profile.availability} />
          <ProfileVisibility
            visibility={profileVisibility}
            onToggle={handleVisibilityToggle}
          />
        </div>
      </div>

      <EditProfileModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        profile={profile}
        onSave={handleSaveProfile}
      />
    </div>
  );
};

export default Profile;