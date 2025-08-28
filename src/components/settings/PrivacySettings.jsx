import React from 'react';
import { Shield } from 'lucide-react';
import SettingsSection from './SettingsSection';
import ToggleSetting from './ToggleSetting';

const PrivacySettings = ({ settings, onUpdate }) => {
  return (
    <SettingsSection icon={Shield} title="Confidentialité">
      <div className="space-y-1">
        <ToggleSetting
          label="Profil public"
          description="Votre profil est visible par tous"
          enabled={settings.profilePublic}
          onChange={(value) => onUpdate('profilePublic', value)}
        />
        <ToggleSetting
          label="Apparaître dans les recherches"
          description="Être trouvé par les patients"
          enabled={settings.showInSearch}
          onChange={(value) => onUpdate('showInSearch', value)}
        />
        <ToggleSetting
          label="Autoriser les messages"
          description="Recevoir des messages de nouveaux patients"
          enabled={settings.allowMessages}
          onChange={(value) => onUpdate('allowMessages', value)}
        />
        <ToggleSetting
          label="Partager les statistiques"
          description="Afficher vos statistiques publiquement"
          enabled={settings.shareStats}
          onChange={(value) => onUpdate('shareStats', value)}
        />
        <ToggleSetting
          label="Traitement des données"
          description="Autoriser l'analyse pour améliorer le service"
          enabled={settings.dataProcessing}
          onChange={(value) => onUpdate('dataProcessing', value)}
        />
      </div>
    </SettingsSection>
  );
};

export default PrivacySettings;