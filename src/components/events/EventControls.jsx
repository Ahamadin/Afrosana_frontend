import React from 'react';
import { Search, Plus } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import SearchInput from './SearchInput';
import FilterSelect from './FilterSelect';

const EventControls = ({
  searchTerm,
  setSearchTerm,
  selectedType,
  setSelectedType,
  selectedStatus,
  setSelectedStatus,
  onCreateEvent
}) => {
  const typeOptions = [
    { value: 'all', label: 'Tous les types' },
    { value: 'webinaire', label: 'Webinaires' },
    { value: 'atelier', label: 'Ateliers' },
    { value: 'conference', label: 'Conférences' },
    { value: 'consultation-groupe', label: 'Consultations de groupe' }
  ];

  const statusOptions = [
    { value: 'all', label: 'Tous les statuts' },
    { value: 'published', label: 'Publiés' },
    { value: 'draft', label: 'Brouillons' },
    { value: 'completed', label: 'Terminés' },
    { value: 'cancelled', label: 'Annulés' }
  ];

  return (
    <Card className="p-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Rechercher un événement..."
          />

          <FilterSelect
            value={selectedType}
            onChange={setSelectedType}
            options={typeOptions}
          />

          <FilterSelect
            value={selectedStatus}
            onChange={setSelectedStatus}
            options={statusOptions}
          />
        </div>

        <Button variant="primary" onClick={onCreateEvent}>
          <Plus className="w-4 h-4" />
          Nouvel événement
        </Button>
      </div>
    </Card>
  );
};

export default EventControls;