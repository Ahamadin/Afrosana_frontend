import React from 'react';
import { Video, Monitor, Settings } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const QuickActions = () => {
  const actions = [
    {
      icon: Video,
      title: 'Nouvelle session',
      description: 'Créer une salle d\'attente',
      variant: 'primary'
    },
    {
      icon: Monitor,
      title: 'Test technique',
      description: 'Vérifier audio/vidéo',
      variant: 'outline',
      iconColor: 'text-info-500'
    },
    {
      icon: Settings,
      title: 'Paramètres',
      description: 'Configurer plateforme',
      variant: 'outline',
      iconColor: 'text-secondary-500'
    }
  ];

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold text-neutral-900 dark:text-dark-text mb-4">
        Actions rapides
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {actions.map((action, index) => (
          <Button key={index} variant={action.variant} className="h-auto p-4 flex-col">
            <action.icon className={`w-8 h-8 mb-3 ${action.iconColor || ''}`} />
            <span className="font-semibold">{action.title}</span>
            <span className={`text-xs mt-1 ${action.variant === 'primary' ? 'opacity-75' : 'text-neutral-500'}`}>
              {action.description}
            </span>
          </Button>
        ))}
      </div>
    </Card>
  );
};

export default QuickActions;