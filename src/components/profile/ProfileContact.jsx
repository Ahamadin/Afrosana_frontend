import React from 'react';
import { Phone, Mail, Globe, Edit3 } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const ProfileContact = ({ contact }) => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-neutral-900 dark:text-dark-text">
          Contact
        </h2>
        <Button variant="ghost" size="sm">
          <Edit3 className="w-4 h-4" />
        </Button>
      </div>
      <div className="space-y-3">
        <div className="flex items-center space-x-3">
          <Phone className="w-4 h-4 text-neutral-400" />
          <span className="text-sm text-neutral-600 dark:text-dark-textSecondary">
            {contact.phone}
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <Mail className="w-4 h-4 text-neutral-400" />
          <span className="text-sm text-neutral-600 dark:text-dark-textSecondary">
            {contact.email}
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <Globe className="w-4 h-4 text-neutral-400" />
          <a 
            href={contact.website} 
            className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
            target="_blank" 
            rel="noopener noreferrer"
          >
            Site web
          </a>
        </div>
      </div>
    </Card>
  );
};

export default ProfileContact;