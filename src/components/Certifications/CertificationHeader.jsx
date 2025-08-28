import React from 'react';
import { Plus, Shield } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const CertificationHeader = ({ onAddCertification }) => {
  return (
    <Card className="p-6 bg-gradient-to-r from-success-50 to-primary-50 dark:from-success-500/10 dark:to-primary-500/10">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-r from-success-500 to-primary-500 rounded-xl flex items-center justify-center">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-dark-text mb-2">
              Profil Certifié ✓
            </h2>
            <p className="text-neutral-600 dark:text-dark-textSecondary">
              Vos certifications renforcent la confiance de vos patients
            </p>
          </div>
        </div>
        <Button variant="primary" onClick={onAddCertification}>
          <Plus className="w-4 h-4" />
          Ajouter certification
        </Button>
      </div>
    </Card>
  );
};

export default CertificationHeader;