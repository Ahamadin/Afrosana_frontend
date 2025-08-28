import React from 'react';
import { Search, Filter, Plus } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const PatientControls = ({
  searchTerm,
  setSearchTerm,
  selectedStatus,
  setSelectedStatus
}) => {
  return (
    <Card className="p-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Rechercher un patient..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full sm:w-64 bg-neutral-50 dark:bg-dark-surface border border-neutral-200 dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Status filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 bg-neutral-50 dark:bg-dark-surface border border-neutral-200 dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">Tous les statuts</option>
            <option value="active">Actifs</option>
            <option value="inactive">Inactifs</option>
          </select>
        </div>

        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4" />
            Filtres avancés
          </Button>
          <Button variant="primary" size="sm">
            <Plus className="w-4 h-4" />
            Nouveau patient
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default PatientControls;