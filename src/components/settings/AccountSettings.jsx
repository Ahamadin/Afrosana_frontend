import React from 'react';
import { User, Save } from 'lucide-react';
import Button from '../ui/Button';
import SettingsSection from './SettingsSection';

const AccountSettings = ({ settings, onUpdate, onSave }) => {
  return (
    <SettingsSection icon={User} title="Informations du compte">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Prénom
          </label>
          <input
            type="text"
            value={settings.firstName}
            onChange={(e) => onUpdate('firstName', e.target.value)}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Nom
          </label>
          <input
            type="text"
            value={settings.lastName}
            onChange={(e) => onUpdate('lastName', e.target.value)}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Email professionnel
          </label>
          <input
            type="email"
            value={settings.email}
            onChange={(e) => onUpdate('email', e.target.value)}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Téléphone
          </label>
          <input
            type="tel"
            value={settings.phoneNumber}
            onChange={(e) => onUpdate('phoneNumber', e.target.value)}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Téléphone urgent
          </label>
          <input
            type="tel"
            value={settings.phoneNumberUrgent}
            onChange={(e) => onUpdate('phoneNumberUrgent', e.target.value)}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <Button variant="primary" onClick={onSave} className="w-full">
          <Save className="w-4 h-4" />
          Enregistrer les modifications
        </Button>
      </div>
    </SettingsSection>
  );
};

export default AccountSettings;