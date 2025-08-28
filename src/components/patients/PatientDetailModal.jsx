
import React from 'react';
import Button from '../ui/Button';

const PatientDetailModal = ({ patient, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-dark-card rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-neutral-200 dark:border-dark-border">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-neutral-900 dark:text-dark-text">
              Profil patient
            </h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              ×
            </Button>
          </div>
        </div>
        
        <div className="p-6">
          {/* Contenu du modal patient */}
          <p className="text-neutral-600 dark:text-dark-textSecondary">
            Détails du patient {patient?.name}...
          </p>
        </div>
      </div>
    </div>
  );
};

export default PatientDetailModal;