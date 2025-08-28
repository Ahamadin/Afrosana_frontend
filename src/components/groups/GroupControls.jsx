
// ===========================================
// components/GroupControls.jsx
import React from 'react';
import { Search, Plus } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const GroupControls = ({
  searchTerm,
  setSearchTerm,
  selectedType,
  setSelectedType,
  onCreateGroup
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
              placeholder="Rechercher un groupe..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full sm:w-64 bg-neutral-50 dark:bg-dark-surface border border-neutral-200 dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Type filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 bg-neutral-50 dark:bg-dark-surface border border-neutral-200 dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">Tous les types</option>
            <option value="public">Publics</option>
            <option value="private">Privés</option>
            <option value="premium">Premium</option>
          </select>
        </div>

        <Button variant="primary" onClick={onCreateGroup}>
          <Plus className="w-4 h-4" />
          Créer un groupe
        </Button>
      </div>
    </Card>
  );
};

export default GroupControls;








