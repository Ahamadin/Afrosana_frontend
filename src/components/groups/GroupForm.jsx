import React from 'react';
import Button from '../ui/Button';

const GroupForm = ({ formData, setFormData, onSubmit, onCancel }) => {
  return (
    <form onSubmit={onSubmit} className="p-6 space-y-4">
      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
          Nom du groupe
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          rows="3"
          className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
          Type de groupe
        </label>
        <select
          value={formData.type}
          onChange={(e) => setFormData({...formData, type: e.target.value})}
          className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="public">Public</option>
          <option value="private">Privé</option>
          <option value="premium">Premium</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
          Mots-clés (séparés par des virgules)
        </label>
        <input
          type="text"
          value={formData.tags}
          onChange={(e) => setFormData({...formData, tags: e.target.value})}
          placeholder="peau, soins, conseils"
          className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <div className="flex space-x-3 pt-4">
        <Button variant="outline" onClick={onCancel} className="flex-1">
          Annuler
        </Button>
        <Button type="submit" variant="primary" className="flex-1">
          Créer le groupe
        </Button>
      </div>
    </form>
  );
};

export default GroupForm;