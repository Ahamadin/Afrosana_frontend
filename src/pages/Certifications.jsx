import React, { useState } from 'react';
import CertificationHeader from '../components/Certifications/CertificationHeader';
import CertificationStats from '../components/Certifications/CertificationStats';
import CertificationsList from '../components/Certifications/CertificationsList';
import CertificationBenefits from '../components/Certifications/CertificationBenefits';
import AddCertificationModal from '../components/Certifications/AddCertificationModal';

const Certifications = () => {
  const [showAddModal, setShowAddModal] = useState(false);

  const certifications = [
    {
      id: 1,
      title: 'Diplôme de Docteur en Médecine',
      institution: 'Université Paris Descartes',
      number: 'DM-2018-PD-1234',
      obtainedDate: '2018-07-15',
      expiryDate: null,
      description: 'Diplôme d\'État de Docteur en Médecine, spécialisation dermatologie.',
      specialties: ['Médecine générale', 'Dermatologie'],
      status: 'verified',
      featured: true,
      verificationUrl: 'https://ordre-medecins.fr/verify/1234'
    },
    {
      id: 2,
      title: 'Spécialisation en Dermatologie',
      institution: 'Hôpital Saint-Louis, Paris',
      number: 'SPEC-DERM-2020-456',
      obtainedDate: '2020-11-30',
      expiryDate: null,
      description: 'Spécialisation complète en dermatologie avec focus sur les pathologies de la peau noire et métissée.',
      specialties: ['Dermatologie', 'Pathologies cutanées'],
      status: 'verified',
      featured: true,
      verificationUrl: 'https://cnrd.fr/verify/456'
    },
    {
      id: 3,
      title: 'Formation en Trichologie Avancée',
      institution: 'Institut International de Trichologie',
      number: 'TRICH-ADV-2021-789',
      obtainedDate: '2021-06-20',
      expiryDate: '2026-06-20',
      description: 'Formation spécialisée dans les troubles capillaires et les traitements spécifiques aux cheveux texturés.',
      specialties: ['Trichologie', 'Troubles capillaires'],
      status: 'verified',
      featured: false,
      verificationUrl: 'https://iit.org/verify/789'
    },
    {
      id: 4,
      title: 'Certification en Dermatologie Esthétique',
      institution: 'Académie Française de Médecine Esthétique',
      number: 'AFME-2022-321',
      obtainedDate: '2022-03-15',
      expiryDate: '2025-03-15',
      description: 'Certification pour la pratique de la dermatologie esthétique et des techniques non-invasives.',
      specialties: ['Médecine esthétique', 'Techniques non-invasives'],
      status: 'verified',
      featured: false,
      verificationUrl: 'https://afme.fr/verify/321'
    },
    {
      id: 5,
      title: 'Formation en Télémédecine',
      institution: 'Université Numérique Santé',
      number: 'TELEM-2023-654',
      obtainedDate: '2023-01-10',
      expiryDate: '2026-01-10',
      description: 'Formation aux bonnes pratiques de la télémédecine et consultation à distance.',
      specialties: ['Télémédecine', 'Consultation à distance'],
      status: 'pending',
      featured: false,
      verificationUrl: null
    }
  ];

  const getStats = () => {
    return {
      total: certifications.length,
      verified: certifications.filter(c => c.status === 'verified').length,
      pending: certifications.filter(c => c.status === 'pending').length,
      expired: certifications.filter(c => c.status === 'expired').length,
      featured: certifications.filter(c => c.featured).length
    };
  };

  const stats = getStats();

  const handleCertificationAction = (certificationId, action) => {
    console.log(`Action ${action} on certification ${certificationId}`);
    // Ici vous implémenteriez les actions sur les certifications
  };

  const handleAddCertification = (formData) => {
    console.log('Adding certification:', formData);
    // Ici vous implémenteriez la logique d'ajout de certification
  };

  return (
    <div className="space-y-6">
      <CertificationHeader onAddCertification={() => setShowAddModal(true)} />
      
      <CertificationStats stats={stats} />

      <CertificationsList 
        certifications={certifications}
        onAction={handleCertificationAction}
      />

      <CertificationBenefits />

      <AddCertificationModal 
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddCertification}
      />
    </div>
  );
};

export default Certifications;