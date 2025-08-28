
// ===========================================
// components/GroupCard.jsx
import React from 'react';
import { Users, MessageCircle, Calendar, Star } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import GroupIcon from './GroupIcon';
import GroupCardStats from './GroupCardStats';
import GroupActions from './GroupActions';
import GroupTags from './GroupTags';

const GroupCard = ({ group, onAction }) => {
  const getTypeColor = (type) => {
    switch (type) {
      case 'public': return 'success';
      case 'private': return 'warning';
      case 'premium': return 'primary';
      default: return 'default';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'public': return 'Public';
      case 'private': return 'Privé';
      case 'premium': return 'Premium';
      default: return type;
    }
  };

  return (
    <Card hover className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <GroupIcon type={group.type} />
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text">
                {group.name}
              </h3>
              <Badge variant={getTypeColor(group.type)}>
                {getTypeLabel(group.type)}
              </Badge>
              {group.featured && (
                <Badge variant="warning">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  Vedette
                </Badge>
              )}
            </div>
            <p className="text-sm text-neutral-600 dark:text-dark-textSecondary mb-3 line-clamp-2">
              {group.description}
            </p>
            <div className="flex items-center space-x-4 text-sm text-neutral-500 dark:text-dark-textSecondary">
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-1" />
                <span>{group.members} membres</span>
              </div>
              <div className="flex items-center">
                <MessageCircle className="w-4 h-4 mr-1" />
                <span>{group.messages} messages</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>Créé {group.createdAt}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <GroupCardStats stats={group.stats} />

      <div className="flex items-center justify-between">
        <GroupTags tags={group.tags} />
        <GroupActions group={group} onAction={onAction} />
      </div>
    </Card>
  );
};

export default GroupCard;