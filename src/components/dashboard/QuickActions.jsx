import React from 'react';
import { Calendar, Video, FileText } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const QuickActions = () => {
  const actions = [
    {
      icon: Calendar,
      title: "Nouveau RDV",
      description: "Planifier consultation",
      color: "text-primary-500"
    },
    {
      icon: Video,
      title: "Téléconsultation",
      description: "Démarrer session",
      color: "text-info-500"
    },
    {
      icon: FileText,
      title: "Nouvel événement",
      description: "Organiser webinaire",
      color: "text-warning-500"
    }
  ];

  return (
    <Card className="lg:col-span-2" gradient>
      <h2 className="text-xl font-bold text-neutral-900 dark:text-dark-text mb-6">
        Actions rapides
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {actions.map((action, index) => (
          <Button key={index} variant="outline" className="h-auto p-4 flex-col hover:shadow-lg">
            <action.icon className={`w-8 h-8 mb-3 ${action.color}`} />
            <span className="font-semibold text-sm">{action.title}</span>
            <span className="text-xs text-neutral-500 mt-1">{action.description}</span>
          </Button>
        ))}
      </div>
    </Card>
  );
};

export default QuickActions;