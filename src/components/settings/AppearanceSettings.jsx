import React from 'react';
import { Palette } from 'lucide-react';
import SettingsSection from './SettingsSection';

const AppearanceSettings = ({ settings, onUpdate }) => {
  return (
    <SettingsSection icon={Palette} title="Apparence">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Thème
          </label>
          <select
            value={settings.theme}
            onChange={(e) => onUpdate('theme', e.target.value)}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="light">Clair</option>
            <option value="dark">Sombre</option>
            <option value="auto">Automatique</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Langue
          </label>
          <select
            value={settings.language}
            onChange={(e) => onUpdate('language', e.target.value)}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="fr">Français</option>
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Fuseau horaire
          </label>
          <select
            value={settings.timezone}
            onChange={(e) => onUpdate('timezone', e.target.value)}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="Europe/Paris">Paris (GMT+1)</option>
            <option value="Europe/Brussels">Bruxelles (GMT+1)</option>
            <option value="Europe/Luxembourg">Luxembourg (GMT+1)</option>
            <option value="Africa/Dakar">Dakar (GMT+0)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Format de date
          </label>
          <select
            value={settings.dateFormat}
            onChange={(e) => onUpdate('dateFormat', e.target.value)}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="dd/mm/yyyy">DD/MM/YYYY</option>
            <option value="mm/dd/yyyy">MM/DD/YYYY</option>
            <option value="yyyy-mm-dd">YYYY-MM-DD</option>
          </select>
        </div>
      </div>
    </SettingsSection>
  );
};

export default AppearanceSettings;