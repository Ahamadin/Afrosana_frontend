import React from 'react';
import { 
  Calendar, 
  Video, 
  Users, 
  TrendingUp,
  Shield,
  Globe
} from 'lucide-react';
import Card from '../ui/Card';

const FeaturesSection = () => {
  const features = [
    {
      icon: Calendar,
      title: "Gestion des rendez-vous",
      description: "Planifiez et gérez vos consultations en ligne et en présentiel"
    },
    {
      icon: Video,
      title: "Téléconsultations",
      description: "Consultez vos patients à distance avec notre plateforme sécurisée"
    },
    {
      icon: Users,
      title: "Dossiers patients",
      description: "Centralisez toutes les informations de vos patients en un lieu"
    },
    {
      icon: TrendingUp,
      title: "Analytics avancés",
      description: "Suivez vos performances et optimisez votre pratique"
    },
    {
      icon: Shield,
      title: "Sécurité RGPD",
      description: "Vos données et celles de vos patients sont protégées"
    },
    {
      icon: Globe,
      title: "Accessible partout",
      description: "Accédez à votre cabinet depuis n'importe où, à tout moment"
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-dark-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-neutral-900 dark:text-dark-text mb-4">
            Tout ce dont vous avez besoin
          </h2>
          <p className="text-xl text-neutral-600 dark:text-dark-textSecondary max-w-3xl mx-auto">
            Une solution complète pour digitaliser votre pratique médicale 
            et offrir une meilleure expérience à vos patients
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-500/20 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-dark-text mb-3">
                {feature.title}
              </h3>
              <p className="text-neutral-600 dark:text-dark-textSecondary">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;