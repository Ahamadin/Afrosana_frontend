import React from 'react';
import { Upload } from 'lucide-react';
import Button from '../ui/Button';
import FormField from './FormField';
import FileUpload from './FileUpload';

const CertificationForm = ({ formData, setFormData, onSubmit, onCancel }) => {
  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={onSubmit} className="p-6 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Titre de la certification"
          type="text"
          value={formData.title}
          onChange={(value) => updateField('title', value)}
          required
        />

        <FormField
          label="Institution délivrant"
          type="text"
          value={formData.institution}
          onChange={(value) => updateField('institution', value)}
          required
        />

        <FormField
          label="Numéro de certification"
          type="text"
          value={formData.number}
          onChange={(value) => updateField('number', value)}
          required
        />

        <FormField
          label="Date d'obtention"
          type="date"
          value={formData.obtainedDate}
          onChange={(value) => updateField('obtainedDate', value)}
          required
        />

        <FormField
          label="Date d'expiration (optionnel)"
          type="date"
          value={formData.expiryDate}
          onChange={(value) => updateField('expiryDate', value)}
        />

        <FormField
          label="URL de vérification (optionnel)"
          type="url"
          value={formData.verificationUrl}
          onChange={(value) => updateField('verificationUrl', value)}
        />

        <div className="md:col-span-2">
          <FormField
            label="Description"
            type="textarea"
            value={formData.description}
            onChange={(value) => updateField('description', value)}
            rows={3}
          />
        </div>

        <div className="md:col-span-2">
          <FormField
            label="Spécialités (séparées par des virgules)"
            type="text"
            value={formData.specialties}
            onChange={(value) => updateField('specialties', value)}
            placeholder="Dermatologie, Trichologie, Médecine esthétique"
          />
        </div>

        <div className="md:col-span-2">
          <FileUpload
            value={formData.file}
            onChange={(file) => updateField('file', file)}
          />
        </div>
      </div>

      <div className="flex space-x-3 pt-4">
        <Button variant="outline" onClick={onCancel} className="flex-1">
          Annuler
        </Button>
        <Button type="submit" variant="primary" className="flex-1">
          Ajouter la certification
        </Button>
      </div>
    </form>
  );
};

export default CertificationForm;
