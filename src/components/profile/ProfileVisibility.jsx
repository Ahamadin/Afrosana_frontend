import React from 'react';
import Card from '../ui/Card';
import VisibilityToggle from './VisibilityToggle';

const ProfileVisibility = ({ visibility, onToggle }) => {
  const visibilityOptions = [
    {
      key: 'public',
      title: 'Profil public',
      description: 'Visible par tous'
    },
    {
      key: 'searchResults',
      title: 'Résultats de recherche',
      description: 'Apparaître dans les recherches'
    },
    {
      key: 'contact',
      title: 'Infos de contact',
      description: 'Afficher téléphone et email'
    },
    {
      key: 'stats',
      title: 'Statistiques',
      description: 'Montrer les statistiques'
    }
  ];

  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold text-neutral-900 dark:text-dark-text mb-4">
        Visibilité du profil
      </h2>
      <div className="space-y-4">
        {visibilityOptions.map((option) => (
          <VisibilityToggle
            key={option.key}
            title={option.title}
            description={option.description}
            enabled={visibility[option.key]}
            onToggle={() => onToggle(option.key)}
          />
        ))}
      </div>
    </Card>
  );
};

export default ProfileVisibility;