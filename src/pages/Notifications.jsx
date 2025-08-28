import React, { useState } from 'react';
import NotificationStats from '../components/notifications/NotificationStats';
import NotificationControls from '../components/notifications/NotificationControls';
import NotificationsList from '../components/notifications/NotificationsList';
import EmptyNotifications from '../components/notifications/EmptyNotifications';
import QuickActions from '../components/notifications/QuickActions';
import NotificationSettings from '../components/notifications/NotificationSettings';

const Notifications = () => {
  const [filter, setFilter] = useState('all');
  const [showSettings, setShowSettings] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState({
    appointments: {
      label: 'Rendez-vous',
      description: 'Nouvelles réservations et modifications',
      enabled: true
    },
    messages: {
      label: 'Messages',
      description: 'Messages de patients et discussions',
      enabled: true
    },
    reviews: {
      label: 'Avis',
      description: 'Nouveaux avis et évaluations',
      enabled: true
    },
    payments: {
      label: 'Paiements',
      description: 'Confirmations de paiement',
      enabled: false
    },
    system: {
      label: 'Système',
      description: 'Mises à jour et maintenance',
      enabled: false
    }
  });

  const notifications = [
    {
      id: 1,
      type: 'appointment',
      title: 'Nouveau rendez-vous',
      message: 'Amina Kone a réservé une consultation pour demain à 14h30.',
      timestamp: 'Il y a 5 minutes',
      read: false,
      priority: 'normal',
      actionRequired: true,
      actionButton: {
        label: 'Confirmer',
        action: 'confirm-appointment'
      }
    },
    {
      id: 2,
      type: 'review',
      title: 'Nouvel avis 5 étoiles',
      message: 'Fatouma Diop a laissé un excellent avis sur votre consultation.',
      timestamp: 'Il y a 1 heure',
      read: false,
      priority: 'normal',
      actionRequired: false,
      actionButton: {
        label: 'Voir l\'avis',
        action: 'view-review'
      }
    },
    {
      id: 3,
      type: 'message',
      title: 'Nouveau message',
      message: 'Question dans le groupe "Soins Peau Noire" qui nécessite votre expertise.',
      timestamp: 'Il y a 2 heures',
      read: false,
      priority: 'normal',
      actionRequired: true,
      actionButton: {
        label: 'Répondre',
        action: 'reply-message'
      }
    },
    {
      id: 4,
      type: 'appointment',
      title: 'Rappel de rendez-vous',
      message: 'Consultation avec Mariam Tall dans 30 minutes (16h15).',
      timestamp: 'Il y a 3 heures',
      read: false,
      priority: 'high',
      actionRequired: false
    },
    {
      id: 5,
      type: 'payment',
      title: 'Paiement reçu',
      message: 'Paiement de 80€ confirmé pour la consultation d\'Aicha Ndiaye.',
      timestamp: 'Il y a 4 heures',
      read: true,
      priority: 'normal',
      actionRequired: false
    },
    {
      id: 6,
      type: 'appointment',
      title: 'Demande d\'annulation',
      message: 'Khadija Barry souhaite annuler son rendez-vous de jeudi.',
      timestamp: 'Hier',
      read: true,
      priority: 'normal',
      actionRequired: true,
      actionButton: {
        label: 'Gérer',
        action: 'manage-cancellation'
      }
    },
    {
      id: 7,
      type: 'system',
      title: 'Mise à jour disponible',
      message: 'Nouvelles fonctionnalités disponibles dans votre tableau de bord.',
      timestamp: 'Il y a 2 jours',
      read: true,
      priority: 'normal',
      actionRequired: false
    }
  ];

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'unread') return !notification.read;
    if (filter === 'urgent') return notification.priority === 'high';
    if (filter === 'action') return notification.actionRequired;
    if (filter !== 'all') return notification.type === filter;
    return true;
  });

  const getStats = () => {
    return {
      total: notifications.length,
      unread: notifications.filter(n => !n.read).length,
      urgent: notifications.filter(n => n.priority === 'high').length,
      actionRequired: notifications.filter(n => n.actionRequired).length
    };
  };

  const stats = getStats();

  const handleNotificationAction = (notificationId, action, data) => {
    console.log(`Action ${action} on notification ${notificationId}`, data);
    // Ici vous implémenteriez les actions sur les notifications
  };

  const handleBulkAction = (action) => {
    const unreadIds = notifications.filter(n => !n.read).map(n => n.id);
    console.log(`Bulk action ${action} on notifications`, unreadIds);
  };

  const updateNotificationSettings = (key, value) => {
    setNotificationSettings(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        enabled: value
      }
    }));
  };

  return (
    <div className="space-y-6">
      <NotificationStats stats={stats} />

      <NotificationControls
        filter={filter}
        setFilter={setFilter}
        stats={stats}
        onBulkAction={handleBulkAction}
        onOpenSettings={() => setShowSettings(true)}
      />

      {filteredNotifications.length > 0 ? (
        <NotificationsList 
          notifications={filteredNotifications}
          onAction={handleNotificationAction}
        />
      ) : (
        <EmptyNotifications filter={filter} />
      )}

      <QuickActions />

      <NotificationSettings 
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        settings={notificationSettings}
        onUpdateSettings={updateNotificationSettings}
      />
    </div>
  );
};

export default Notifications;
