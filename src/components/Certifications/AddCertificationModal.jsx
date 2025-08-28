import React, { useState } from 'react';
import CertificationForm from './CertificationForm';

const AddCertificationModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    institution: '',
    number: '',
    obtainedDate: '',
    expiryDate: '',
    description: '',
    specialties: '',
    verificationUrl: '',
    file: null
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
    setFormData({
      title: '',
      institution: '',
      number: '',
      obtainedDate: '',
      expiryDate: '',
      description: '',
      specialties: '',
      verificationUrl: '',
      file: null
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-dark-card rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-neutral-200 dark:border-dark-border">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-dark-text">
            Ajouter une certification
          </h2>
        </div>
        
        <CertificationForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      </div>
    </div>
  );
};

export default AddCertificationModal;