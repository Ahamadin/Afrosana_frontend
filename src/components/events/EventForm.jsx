import React from 'react';
import Button from '../ui/Button';
import FormField from './FormField';

const EventForm = ({ formData, setFormData, onSubmit, onCancel }) => {
  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={onSubmit} className="p-6 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <FormField
            label="Titre de l'événement"
            type="text"
            value={formData.title}
            onChange={(value) => updateField('title', value)}
            required
          />
        </div>

        <div className="md:col-span-2">
          <FormField
            label="Description"
            type="textarea"
            value={formData.description}
            onChange={(value) => updateField('description', value)}
            rows={3}
          />
        </div>

        <FormField
          label="Type d'événement"
          type="select"
          value={formData.type}
          onChange={(value) => updateField('type', value)}
          options={[
            { value: 'webinaire', label: 'Webinaire' },
            { value: 'atelier', label: 'Atelier' },
            { value: 'conference', label: 'Conférence' },
            { value: 'consultation-groupe', label: 'Consultation de groupe' }
          ]}
        />

        <FormField
          label="Format"
          type="select"
          value={formData.format}
          onChange={(value) => updateField('format', value)}
          options={[
            { value: 'online', label: 'En ligne' },
            { value: 'in-person', label: 'En présentiel' },
            { value: 'hybrid', label: 'Hybride' }
          ]}
        />

        <FormField
          label="Date"
          type="date"
          value={formData.date}
          onChange={(value) => updateField('date', value)}
          required
        />

        <FormField
          label="Heure"
          type="time"
          value={formData.time}
          onChange={(value) => updateField('time', value)}
          required
        />

        <FormField
          label="Durée (minutes)"
          type="number"
          value={formData.duration}
          onChange={(value) => updateField('duration', parseInt(value))}
        />

        <FormField
          label="Participants max"
          type="number"
          value={formData.maxParticipants}
          onChange={(value) => updateField('maxParticipants', parseInt(value))}
        />

        <FormField
          label="Prix (€)"
          type="number"
          step="0.01"
          value={formData.price}
          onChange={(value) => updateField('price', parseFloat(value))}
        />

        <div className="md:col-span-2">
          <FormField
            label="Mots-clés (séparés par des virgules)"
            type="text"
            value={formData.tags}
            onChange={(value) => updateField('tags', value)}
            placeholder="santé, peau, webinaire"
          />
        </div>
      </div>

      <div className="flex space-x-3 pt-4">
        <Button variant="outline" onClick={onCancel} className="flex-1">
          Annuler
        </Button>
        <Button type="submit" variant="primary" className="flex-1">
          Créer l'événement
        </Button>
      </div>
    </form>
  );
};

export default EventForm;