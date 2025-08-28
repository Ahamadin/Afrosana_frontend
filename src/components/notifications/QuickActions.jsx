import React from 'react';
import { Archive, Filter, Settings } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const QuickActions = () => {
  const actions = [
    {
      icon: Archive,
      title: 'Archiver anciennes',
      description: 'Notifications de plus de 30 jours'
    },
    {
      icon: Filter,
      title: 'Filtres personnalisés',
      description: 'Créer des règles de tri'
    },
    {
      icon: Settings,
      title: 'Préférences',
      description: 'Email, SMS, push'
    }
  ];

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text mb-4">
        Actions rapides
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {actions.map((action, index) => (
          <Button key={index} variant="outline" className="h-auto p-4 flex-col">
            <action.icon className="w-6 h-6 mb-2 text-neutral-400" />
            <span className="font-medium">{action.title}</span>
            <span className="text-xs text-neutral-500 mt-1">{action.description}</span>
          </Button>
        ))}
      </div>
    </Card>
  );
};

export default QuickActions;
