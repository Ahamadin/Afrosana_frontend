import React from 'react';
import { Calendar, Users, Euro, Star } from 'lucide-react';
import MetricCard from './MetricCard';

const KeyMetrics = ({ metrics }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <MetricCard
        title="Rendez-vous"
        value={metrics.appointments.total}
        change={metrics.appointments.change}
        changeType={metrics.appointments.changeType}
        description={metrics.appointments.description}
        icon={Calendar}
        color="primary"
      />
      <MetricCard
        title="Nouveaux patients"
        value={metrics.patients.total}
        change={metrics.patients.change}
        changeType={metrics.patients.changeType}
        description={metrics.patients.description}
        icon={Users}
        color="success"
      />
      <MetricCard
        title="Revenus"
        value={metrics.revenue.total}
        change={metrics.revenue.change}
        changeType={metrics.revenue.changeType}
        description={metrics.revenue.description}
        icon={Euro}
        color="warning"
      />
      <MetricCard
        title="Satisfaction"
        value={metrics.satisfaction.total}
        change={metrics.satisfaction.change}
        changeType={metrics.satisfaction.changeType}
        description={metrics.satisfaction.description}
        icon={Star}
        color="info"
      />
    </div>
  );
};

export default KeyMetrics;
