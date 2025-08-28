import React from 'react';
import { Filter, Plus } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import SearchInput from './SearchInput';
import FilterSelect from './FilterSelect';

const AppointmentControlsAdvanced = ({
  searchTerm,
  setSearchTerm,
  selectedFilter,
  setSelectedFilter,
  selectedDate,
  setSelectedDate
}) => {
  const statusOptions = [
    { value: 'all', label: 'Tous les statuts' },
    { value: 'pending', label: 'En attente' },
    { value: 'confirmed', label: 'Confirmés' },
    { value: 'completed', label: 'Terminés' },
    { value: 'cancelled', label: 'Annulés' }
  ];

  const dateOptions = [
    { value: 'today', label: 'Aujourd\'hui' },
    { value: 'tomorrow', label: 'Demain' },
    { value: 'week', label: 'Cette semaine' },
    { value: 'month', label: 'Ce mois' },
    { value: 'all', label: 'Toutes les dates' }
  ];

  return (
    <Card className="p-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Rechercher un patient..."
          />

          <FilterSelect
            value={selectedFilter}
            onChange={setSelectedFilter}
            options={statusOptions}
          />

          <FilterSelect
            value={selectedDate}
            onChange={setSelectedDate}
            options={dateOptions}
          />
        </div>

        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4" />
            Filtres avancés
          </Button>
          <Button variant="primary" size="sm">
            <Plus className="w-4 h-4" />
            Nouveau RDV
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default AppointmentControlsAdvanced;