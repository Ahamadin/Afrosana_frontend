import React from 'react';
import { Users, UserCheck, Star, UserPlus } from 'lucide-react';
import Card from '../ui/Card';

const PatientStatsWithIcons = ({ stats }) => {
  const statItems = [
    {
      icon: Users,
      value: stats.total,
      label: 'Total patients',
      colorClass: 'text-primary-600 dark:text-primary-400',
      bgClass: 'bg-primary-100 dark:bg-primary-500/20'
    },
    {
      icon: UserCheck,
      value: stats.active,
      label: 'Patients actifs',
      colorClass: 'text-success-600 dark:text-success-400',
      bgClass: 'bg-success-100 dark:bg-success-500/20'
    },
    {
      icon: Star,
      value: stats.vip,
      label: 'Patients VIP',
      colorClass: 'text-warning-600 dark:text-warning-400',
      bgClass: 'bg-warning-100 dark:bg-warning-500/20'
    },
    {
      icon: UserPlus,
      value: stats.newThisMonth,
      label: 'Nouveaux ce mois',
      colorClass: 'text-info-600 dark:text-info-400',
      bgClass: 'bg-info-100 dark:bg-info-500/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {statItems.map((stat, index) => (
        <Card key={index} className="p-4">
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-xl ${stat.bgClass}`}>
              <stat.icon className={`w-6 h-6 ${stat.colorClass}`} />
            </div>
            <div>
              <div className={`text-2xl font-bold ${stat.colorClass}`}>
                {stat.value}
              </div>
              <div className="text-sm text-neutral-500 dark:text-dark-textSecondary">
                {stat.label}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default PatientStatsWithIcons;