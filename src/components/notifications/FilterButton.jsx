import React from 'react';
import Button from '../ui/Button';

const FilterButton = ({ active, onClick, label }) => {
  return (
    <Button 
      variant={active ? 'primary' : 'outline'} 
      size="sm"
      onClick={onClick}
    >
      {label}
    </Button>
  );
};

export default FilterButton;
