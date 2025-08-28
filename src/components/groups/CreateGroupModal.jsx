import React, { useState } from 'react';
import GroupForm from './GroupForm';

const CreateGroupModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: 'public',
    tags: '',
    maxMembers: 100
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
    setFormData({
      name: '',
      description: '',
      type: 'public',
      tags: '',
      maxMembers: 100
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-dark-card rounded-xl max-w-md w-full">
        <div className="p-6 border-b border-neutral-200 dark:border-dark-border">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-dark-text">
            Créer un nouveau groupe
          </h2>
        </div>
        
        <GroupForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      </div>
    </div>
  );
};

export default CreateGroupModal;