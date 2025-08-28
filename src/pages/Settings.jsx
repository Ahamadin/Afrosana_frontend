import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import AccountSettings from '../components/settings/AccountSettings';
import SecuritySettings from '../components/settings/SecuritySettings';
import NotificationSettings from '../components/settings/NotificationSettings';
import PrivacySettings from '../components/settings/PrivacySettings';
import AppearanceSettings from '../components/settings/AppearanceSettings';
import DataManagement from '../components/settings/DataManagement';
import SupportSection from '../components/settings/SupportSection';
import { useTheme } from '../contexts/ThemeContext';
import api from '../config/axiosConfig';

const Settings = () => {
  const { user, fetchProfile } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const [accountSettings, setAccountSettings] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phoneNumber: user?.phoneNumber || '',
    phoneNumberUrgent: user?.phoneNumberUrgent || ''
  });

  const [securitySettings, setSecuritySettings] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    showPassword: false
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailAppointments: user?.preferences?.notificationEmail ?? true,
    emailMessages: true,
    emailReviews: false,
    emailMarketing: user?.preferences?.marketingEmails ?? false,
    pushAppointments: user?.preferences?.reminderAppointment ?? true,
    pushMessages: true,
    pushReviews: true,
    smsReminders: user?.preferences?.notificationSms ?? false
  });

  const [privacySettings, setPrivacySettings] = useState({
    profilePublic: (user?.preferences?.privacyLevel ?? 'public') === 'public',
    showInSearch: true,
    allowMessages: true,
    shareStats: false,
    dataProcessing: true
  });

  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: isDark ? 'dark' : 'light',
    language: user?.preferredLanguage || 'fr',
    timezone: user?.calendars?.[0]?.timeZone || 'Europe/Paris',
    dateFormat: 'dd/mm/yyyy'
  });

  // Mettre à jour les paramètres lorsque l'utilisateur change
  useEffect(() => {
    if (user) {
      setAccountSettings({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phoneNumber: user.phoneNumber || '',
        phoneNumberUrgent: user.phoneNumberUrgent || ''
      });
      setNotificationSettings({
        emailAppointments: user.preferences?.notificationEmail ?? true,
        emailMessages: true,
        emailReviews: false,
        emailMarketing: user.preferences?.marketingEmails ?? false,
        pushAppointments: user.preferences?.reminderAppointment ?? true,
        pushMessages: true,
        pushReviews: true,
        smsReminders: user.preferences?.notificationSms ?? false
      });
      setPrivacySettings({
        profilePublic: (user.preferences?.privacyLevel ?? 'public') === 'public',
        showInSearch: true,
        allowMessages: true,
        shareStats: false,
        dataProcessing: true
      });
      setAppearanceSettings({
        theme: isDark ? 'dark' : 'light',
        language: user.preferredLanguage || 'fr',
        timezone: user.calendars?.[0]?.timeZone || 'Europe/Paris',
        dateFormat: 'dd/mm/yyyy'
      });
    }
  }, [user, isDark]);

  const handleAccountUpdate = (field, value) => {
    setAccountSettings((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSecurityUpdate = (field, value) => {
    setSecuritySettings((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNotificationUpdate = (field, value) => {
    setNotificationSettings((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePrivacyUpdate = (field, value) => {
    setPrivacySettings((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAppearanceUpdate = (field, value) => {
    setAppearanceSettings((prev) => ({
      ...prev,
      [field]: value
    }));

    if (field === 'theme') {
      if ((value === 'dark' && !isDark) || (value === 'light' && isDark)) {
        toggleTheme();
      }
    }
  };

  const handleSaveAccount = async () => {
    try {
      const response = await api.put('/users/profile', {
        firstName: accountSettings.firstName,
        lastName: accountSettings.lastName,
        email: accountSettings.email,
        phoneNumber: accountSettings.phoneNumber,
        phoneNumberUrgent: accountSettings.phoneNumberUrgent
      });
      await fetchProfile(); // Rafraîchir les données utilisateur
      console.log('Profil mis à jour:', response.data);
    } catch (error) {
      console.error('Erreur lors de la mise à jour du profil:', error);
      throw new Error(error.response?.data?.message || 'Erreur lors de la mise à jour du profil');
    }
  };

  const handleChangePassword = async () => {
    if (securitySettings.newPassword !== securitySettings.confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    try {
      const response = await api.put('/users/profile', {
        newPassword: securitySettings.newPassword
      });
      await fetchProfile(); // Rafraîchir les données utilisateur
      setSecuritySettings({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
        showPassword: false
      });
      console.log('Mot de passe mis à jour:', response.data);
    } catch (error) {
      console.error('Erreur lors du changement de mot de passe:', error);
      throw new Error(error.response?.data?.message || 'Erreur lors du changement de mot de passe');
    }
  };

  const handleExportData = () => {
    console.log('Exportation des données utilisateur');
  };

  const handleDeleteAccount = () => {
    if (confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.')) {
      console.log('Suppression du compte');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-dark-text">
            Paramètres
          </h1>
          <p className="text-neutral-500 dark:text-dark-textSecondary">
            Gérez vos préférences et paramètres de compte
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AccountSettings
          settings={accountSettings}
          onUpdate={handleAccountUpdate}
          onSave={handleSaveAccount}
        />

        <SecuritySettings
          settings={securitySettings}
          onUpdate={handleSecurityUpdate}
          onChangePassword={handleChangePassword}
        />

        <NotificationSettings
          settings={notificationSettings}
          onUpdate={handleNotificationUpdate}
        />

        <PrivacySettings
          settings={privacySettings}
          onUpdate={handlePrivacyUpdate}
        />

        <AppearanceSettings
          settings={appearanceSettings}
          onUpdate={handleAppearanceUpdate}
        />

        <DataManagement
          onExportData={handleExportData}
          onDeleteAccount={handleDeleteAccount}
        />
      </div>

      <SupportSection />
    </div>
  );
};

export default Settings;