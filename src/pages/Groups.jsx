import React, { useState } from 'react';
import GroupStats from '../components/groups/GroupStats';
import GroupControls from '../components/groups/GroupControls';
import GroupsList from '../components/groups/GroupsList';
import EmptyGroups from '../components/groups/EmptyGroups';
import CreateGroupModal from '../components/groups/CreateGroupModal';

const Groups = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const groups = [
    {
      id: 1,
      name: 'Soins Peau Noire',
      description: 'Groupe dédié aux conseils et partages d\'expériences sur les soins spécifiques à la peau noire et métissée.',
      type: 'public',
      members: 245,
      messages: 1240,
      createdAt: 'Jan 2024',
      featured: true,
      stats: {
        newMembers: 12,
        activeToday: 45,
        engagement: 78
      },
      tags: ['peau', 'soins', 'conseils', 'routine']
    },
    {
      id: 2,
      name: 'Cheveux Crépus & Frisés',
      description: 'Communauté pour partager des techniques, produits et conseils pour l\'entretien des cheveux texturés.',
      type: 'public',
      members: 189,
      messages: 892,
      createdAt: 'Fév 2024',
      featured: false,
      stats: {
        newMembers: 8,
        activeToday: 32,
        engagement: 65
      },
      tags: ['cheveux', 'crépus', 'produits', 'techniques']
    },
    {
      id: 3,
      name: 'Fertilité & Grossesse',
      description: 'Espace privé pour discuter des questions de fertilité, grossesse et santé reproductive.',
      type: 'private',
      members: 67,
      messages: 445,
      createdAt: 'Mar 2024',
      featured: true,
      stats: {
        newMembers: 5,
        activeToday: 18,
        engagement: 85
      },
      tags: ['fertilité', 'grossesse', 'santé-reproductive']
    },
    {
      id: 4,
      name: 'Nutrition & Bien-être',
      description: 'Groupe premium axé sur la nutrition adaptée aux besoins spécifiques et le bien-être global.',
      type: 'premium',
      members: 124,
      messages: 678,
      createdAt: 'Avr 2024',
      featured: false,
      stats: {
        newMembers: 15,
        activeToday: 28,
        engagement: 72
      },
      tags: ['nutrition', 'bien-être', 'alimentation', 'santé']
    },
    {
      id: 5,
      name: 'Dermatologie Générale',
      description: 'Questions et réponses sur les problèmes dermatologiques courants avec l\'expertise du Dr. Diallo.',
      type: 'public',
      members: 312,
      messages: 1567,
      createdAt: 'Mai 2024',
      featured: true,
      stats: {
        newMembers: 22,
        activeToday: 67,
        engagement: 82
      },
      tags: ['dermatologie', 'diagnostic', 'traitement', 'expertise']
    }
  ];

  const filteredGroups = groups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         group.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = selectedType === 'all' || group.type === selectedType;
    
    return matchesSearch && matchesType;
  });

  const getStats = () => {
    return {
      total: groups.length,
      public: groups.filter(g => g.type === 'public').length,
      private: groups.filter(g => g.type === 'private').length,
      premium: groups.filter(g => g.type === 'premium').length,
      totalMembers: groups.reduce((sum, group) => sum + group.members, 0),
      totalMessages: groups.reduce((sum, group) => sum + group.messages, 0)
    };
  };

  const stats = getStats();

  const handleCreateGroup = (formData) => {
    console.log('Creating group:', formData);
    // Ici vous implémenteriez la logique de création de groupe
  };

  const handleGroupAction = (groupId, action) => {
    console.log('Group action:', action, 'on group:', groupId);
  };

  return (
    <div className="space-y-6">
      <GroupStats stats={stats} />

      <GroupControls
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        onCreateGroup={() => setShowCreateModal(true)}
      />

      {filteredGroups.length > 0 ? (
        <GroupsList 
          groups={filteredGroups}
          onAction={handleGroupAction}
        />
      ) : (
        <EmptyGroups />
      )}

      <CreateGroupModal 
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateGroup}
      />
    </div>
  );
};

export default Groups;