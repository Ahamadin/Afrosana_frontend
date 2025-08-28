import React from 'react';
import { Download, Trash2, AlertTriangle } from 'lucide-react';
import Button from '../ui/Button';
import SettingsSection from './SettingsSection';

const DataManagement = ({ onExportData, onDeleteAccount }) => {
  return (
    <SettingsSection icon={Download} title="Gestion des données">
      <div className="space-y-4">
        <div className="p-4 bg-info-50 dark:bg-info-500/10 rounded-lg">
          <h3 className="text-sm font-semibold text-info-800 dark:text-info-300 mb-2">
            Exporter vos données
          </h3>
          <p className="text-sm text-info-700 dark:text-info-400 mb-3">
            Téléchargez une copie de toutes vos données personnelles et professionnelles.
          </p>
          <Button variant="outline" size="sm" onClick={onExportData}>
            <Download className="w-4 h-4" />
            Exporter les données
          </Button>
        </div>

        <div className="p-4 bg-error-50 dark:bg-error-500/10 rounded-lg">
          <h3 className="text-sm font-semibold text-error-800 dark:text-error-300 mb-2 flex items-center">
            <AlertTriangle className="w-4 h-4 mr-2" />
            Zone de danger
          </h3>
          <p className="text-sm text-error-700 dark:text-error-400 mb-3">
            La suppression de votre compte est irréversible. Toutes vos données seront définitivement perdues.
          </p>
          <Button variant="danger" size="sm" onClick={onDeleteAccount}>
            <Trash2 className="w-4 h-4" />
            Supprimer le compte
          </Button>
        </div>
      </div>
    </SettingsSection>
  );
};

export default DataManagement;