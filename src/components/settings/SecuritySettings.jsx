import React from 'react';
import { Key, Eye, EyeOff } from 'lucide-react';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import SettingsSection from './SettingsSection';

const SecuritySettings = ({ settings, onUpdate, onChangePassword }) => {
  return (
    <SettingsSection icon={Key} title="Sécurité">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Mot de passe actuel
          </label>
          <div className="relative">
            <input
              type={settings.showPassword ? 'text' : 'password'}
              value={settings.currentPassword}
              onChange={(e) => onUpdate('currentPassword', e.target.value)}
              className="w-full px-3 py-2 pr-10 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              type="button"
              onClick={() => onUpdate('showPassword', !settings.showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
            >
              {settings.showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Nouveau mot de passe
          </label>
          <input
            type="password"
            value={settings.newPassword}
            onChange={(e) => onUpdate('newPassword', e.target.value)}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Confirmer le nouveau mot de passe
          </label>
          <input
            type="password"
            value={settings.confirmPassword}
            onChange={(e) => onUpdate('confirmPassword', e.target.value)}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <Button variant="warning" onClick={onChangePassword} className="w-full">
          <Key className="w-4 h-4" />
          Changer le mot de passe
        </Button>

        <div className="pt-4 border-t border-neutral-200 dark:border-dark-border">
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-dark-text mb-3">
            Authentification à deux facteurs
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-neutral-600 dark:text-dark-textSecondary">
                Sécurisez votre compte avec 2FA
              </div>
              <Badge variant="error" size="xs">Non configuré</Badge>
            </div>
            <Button variant="outline" size="sm">
              Configurer
            </Button>
          </div>
        </div>
      </div>
    </SettingsSection>
  );
};

export default SecuritySettings;