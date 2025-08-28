import React from 'react';
import { Eye } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import ActivityItem from './ActivityItem';

const RecentActivity = ({ activities }) => {
  return (
    <Card className="h-fit">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-neutral-900 dark:text-dark-text">
          Activité récente
        </h2>
        <Button variant="ghost" size="sm">
          <Eye className="w-4 h-4" />
          Tout voir
        </Button>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <ActivityItem key={index} activity={activity} />
        ))}
      </div>
    </Card>
  );
};

export default RecentActivity;