import React, { useState } from 'react';
import { Save } from 'lucide-react';
import Button from '../ui/Button';
import ProfileForm from './ProfileForm';

const EditProfileModal = ({ isOpen, onClose, profile, onSave }) => {
  const [formData, setFormData] = useState({
    name: profile.name,
    specialty: profile.specialty,
    location: profile.location,
    phone: profile.contact.phone,
    email: profile.contact.email,
    website: profile.contact.website,
    bio: profile.bio,
    languages: profile.languages.join(', '),
    specializations: profile.specializations.join(', '),
    consultationPrice: profile.pricing.consultation,
    teleconsultationPrice: profile.pricing.teleconsultation,
    followUpPrice: profile.pricing.followUp
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-dark-card rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-neutral-200 dark:border-dark-border">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-dark-text">
            Modifier le profil professionnel
          </h2>
        </div>
        
        <ProfileForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      </div>
    </div>
  );
};

export default EditProfileModal;