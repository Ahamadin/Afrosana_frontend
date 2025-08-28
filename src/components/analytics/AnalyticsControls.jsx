import React from 'react';
import { Filter, Download } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const AnalyticsControls = ({ timeRange, setTimeRange, selectedMetric, setSelectedMetric }) => {
  return (
    <Card className="p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 bg-neutral-50 dark:bg-dark-surface border border-neutral-200 dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="7d">7 derniers jours</option>
            <option value="30d">30 derniers jours</option>
            <option value="90d">3 derniers mois</option>
            <option value="1y">1 an</option>
          </select>
          
          <select
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
            className="px-3 py-2 bg-neutral-50 dark:bg-dark-surface border border-neutral-200 dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="appointments">Rendez-vous</option>
            <option value="revenue">Revenus</option>
            <option value="patients">Patients</option>
            <option value="satisfaction">Satisfaction</option>
          </select>
        </div>

        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4" />
            Filtres
          </Button>
          <Button variant="primary" size="sm">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default AnalyticsControls;
