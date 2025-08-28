import React from 'react';
import Button from '../ui/Button';

const QuickActionButton = ({ icon: Icon, title, description, color, onClick }) => {
  return (
    <Button variant="outline" className="h-auto p-4 flex-col hover:shadow-lg" onClick={onClick}>
      <Icon className={`w-8 h-8 mb-3 ${color}`} />
      <span className="font-semibold text-sm">{title}</span>
      <span className="text-xs text-neutral-500 mt-1">{description}</span>
    </Button>
  );
};

export default QuickActionButton;