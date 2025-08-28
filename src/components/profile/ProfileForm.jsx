import React from 'react';
import { Save } from 'lucide-react';
import Button from '../ui/Button';

const ProfileForm = ({ formData, setFormData, onSubmit, onCancel }) => {
  return (
    <form onSubmit={onSubmit} className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Nom complet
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
            Spécialité
          </label>
          <input
            type="text"
            value={formData.specialty}
            onChange={(e) => setFormData({...formData, specialty: e.target.value})}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Localisation
          </label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => setFormData({...formData, location: e.target.value})}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Téléphone
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Email
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Site web
          </label>
          <input
            type="url"
            value={formData.website}
            onChange={(e) => setFormData({...formData, website: e.target.value})}
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
          Biographie
        </label>
        <textarea
          value={formData.bio}
          onChange={(e) => setFormData({...formData, bio: e.target.value})}
          rows="4"
          className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Langues parlées (séparées par des virgules)
          </label>
          <input
            type="text"
            value={formData.languages}
            onChange={(e) => setFormData({...formData, languages: e.target.value})}
            placeholder="Français, Anglais, Wolof"
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Spécialisations (séparées par des virgules)
          </label>
          <input
            type="text"
            value={formData.specializations}
            onChange={(e) => setFormData({...formData, specializations: e.target.value})}
            placeholder="Acné, Peau noire, Trichologie"
            className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text mb-4">
          Tarification (€)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
              Consultation
            </label>
            <input
              type="number"
              value={formData.consultationPrice}
              onChange={(e) => setFormData({...formData, consultationPrice: parseInt(e.target.value)})}
              className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
              Téléconsultation
            </label>
            <input
              type="number"
              value={formData.teleconsultationPrice}
              onChange={(e) => setFormData({...formData, teleconsultationPrice: parseInt(e.target.value)})}
              className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
              Suivi
            </label>
            <input
              type="number"
              value={formData.followUpPrice}
              onChange={(e) => setFormData({...formData, followUpPrice: parseInt(e.target.value)})}
              className="w-full px-3 py-2 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>

      <div className="flex space-x-3 pt-4">
        <Button variant="outline" onClick={onCancel} className="flex-1">
          Annuler
        </Button>
        <Button type="submit" variant="primary" className="flex-1">
          <Save className="w-4 h-4" />
          Enregistrer
        </Button>
      </div>
    </form>
  );
};

export default ProfileForm;