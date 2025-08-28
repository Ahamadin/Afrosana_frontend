import React from 'react';
import { TrendingUp, Activity, Clock, Star } from 'lucide-react';
import Card from '../ui/Card';

const InsightsRecommendations = () => {
  const insights = [
    {
      icon: TrendingUp,
      title: "Performance en hausse",
      description: "Vos téléconsultations ont augmenté de 28% ce mois-ci.",
      bgColor: "bg-success-50 dark:bg-success-500/10",
      iconColor: "text-success-500",
      titleColor: "text-success-800 dark:text-success-300",
      descriptionColor: "text-success-700 dark:text-success-400"
    },
    {
      icon: Activity,
      title: "Pic d'activité",
      description: "Les créneaux de 14h-16h sont les plus demandés.",
      bgColor: "bg-info-50 dark:bg-info-500/10",
      iconColor: "text-info-500",
      titleColor: "text-info-800 dark:text-info-300",
      descriptionColor: "text-info-700 dark:text-info-400"
    },
    {
      icon: Clock,
      title: "Optimisation suggérée",
      description: "Considérez ajouter plus de créneaux le jeudi après-midi.",
      bgColor: "bg-warning-50 dark:bg-warning-500/10",
      iconColor: "text-warning-500",
      titleColor: "text-warning-800 dark:text-warning-300",
      descriptionColor: "text-warning-700 dark:text-warning-400"
    },
    {
      icon: Star,
      title: "Excellent retour patient",
      description: "Votre note de satisfaction est au-dessus de la moyenne.",
      bgColor: "bg-primary-50 dark:bg-primary-500/10",
      iconColor: "text-primary-500",
      titleColor: "text-primary-800 dark:text-primary-300",
      descriptionColor: "text-primary-700 dark:text-primary-400"
    }
  ];

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text mb-4">
        Insights et recommandations
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          {insights.slice(0, 2).map((insight, index) => (
            <div key={index} className={`flex items-start space-x-3 p-4 rounded-lg ${insight.bgColor}`}>
              <insight.icon className={`w-5 h-5 mt-0.5 ${insight.iconColor}`} />
              <div>
                <h4 className={`text-sm font-semibold ${insight.titleColor}`}>
                  {insight.title}
                </h4>
                <p className={`text-sm ${insight.descriptionColor}`}>
                  {insight.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="space-y-3">
          {insights.slice(2, 4).map((insight, index) => (
            <div key={index} className={`flex items-start space-x-3 p-4 rounded-lg ${insight.bgColor}`}>
              <insight.icon className={`w-5 h-5 mt-0.5 ${insight.iconColor}`} />
              <div>
                <h4 className={`text-sm font-semibold ${insight.titleColor}`}>
                  {insight.title}
                </h4>
                <p className={`text-sm ${insight.descriptionColor}`}>
                  {insight.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default InsightsRecommendations;