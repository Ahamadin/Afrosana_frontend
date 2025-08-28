import React from 'react';
import { Bell } from 'lucide-react';
import SettingsSection from './SettingsSection';
import ToggleSetting from './ToggleSetting';

const NotificationSettings = ({ settings, onUpdate }) => {
  return (
    <SettingsSection icon={Bell} title="Notifications">
      <div className="space-y-1">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-dark-text mb-2">
            Notifications par email
          </h3>
          <ToggleSetting
            label="Rendez-vous"
            description="Nouvelles réservations et modifications"
            enabled={settings.emailAppointments}
            onChange={(value) => onUpdate('emailAppointments', value)}
          />
          <ToggleSetting
            label="Messages"
            description="Messages de patients et discussions"
            enabled={settings.emailMessages}
            onChange={(value) => onUpdate('emailMessages', value)}
          />
          <ToggleSetting
            label="Avis et évaluations"
            description="Nouveaux avis de patients"
            enabled={settings.emailReviews}
            onChange={(value) => onUpdate('emailReviews', value)}
          />
          <ToggleSetting
            label="Marketing"
            description="Actualités et promotions Afrosana"
            enabled={settings.emailMarketing}
            onChange={(value) => onUpdate('emailMarketing', value)}
          />
        </div>

        <div className="pt-4 border-t border-neutral-200 dark:border-dark-border">
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-dark-text mb-2">
            Notifications push
          </h3>
          <ToggleSetting
            label="Rendez-vous"
            description="Alertes en temps réel"
            enabled={settings.pushAppointments}
            onChange={(value) => onUpdate('pushAppointments', value)}
          />
          <ToggleSetting
            label="Messages"
            description="Nouveaux messages instantanés"
            enabled={settings.pushMessages}
            onChange={(value) => onUpdate('pushMessages', value)}
          />
          <ToggleSetting
            label="Rappels SMS"
            description="Rappels de RDV par SMS"
            enabled={settings.smsReminders}
            onChange={(value) => onUpdate('smsReminders', value)}
          />
        </div>
      </div>
    </SettingsSection>
  );
};

export default NotificationSettings;