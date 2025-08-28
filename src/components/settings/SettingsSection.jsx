import React from 'react';
import Card from '../ui/Card';

const SettingsSection = ({ icon: Icon, title, children }) => (
  <Card className="p-6">
    <div className="flex items-center space-x-3 mb-6">
      <div className="p-2 bg-primary-100 dark:bg-primary-500/20 rounded-lg">
        <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
      </div>
      <h2 className="text-xl font-semibold text-neutral-900 dark:text-dark-text">
        {title}
      </h2>
    </div>
    {children}
  </Card>
);

export default SettingsSection;
