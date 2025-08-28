import React, { useState } from 'react';
import { X } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const AddSlotModal = ({ day, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    startTime: '',
    endTime: '',
    reason: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.startTime) {
      newErrors.startTime = "L'heure de début est requise";
    }

    if (!formData.endTime) {
      newErrors.endTime = "L'heure de fin est requise";
    }

    if (formData.startTime && formData.endTime) {
      const start = new Date(`2000-01-01T${formData.startTime}:00`);
      const end = new Date(`2000-01-01T${formData.endTime}:00`);

      if (end <= start) {
        newErrors.endTime = "L'heure de fin doit être après l'heure de début";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      await onSave(formData);
    } catch (error) {
      console.error("Erreur lors de l'ajout du créneau:", error);
      setErrors({
        general: error.message || "Une erreur est survenue lors de l'ajout du créneau",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md relative">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-dark-text">
            Ajouter un créneau - {day.charAt(0).toUpperCase() + day.slice(1)}
          </h2>
          <button
            onClick={handleClose}
            disabled={loading}
            className="p-2 text-neutral-400 hover:text-neutral-600 dark:hover:text-dark-text rounded-lg transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {errors.general && (
            <div className="bg-error-50 border border-error-200 rounded-lg p-3">
              <p className="text-error-600 text-sm">{errors.general}</p>
            </div>
          )}

          <div>
            <label
              htmlFor="startTime"
              className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-1"
            >
              Heure de début *
            </label>
            <input
              type="time"
              id="startTime"
              name="startTime"
              value={formData.startTime}
              onChange={handleInputChange}
              disabled={loading}
              className={`
                w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent
                disabled:opacity-50 disabled:cursor-not-allowed
                dark:bg-dark-surface dark:border-dark-border dark:text-dark-text
                ${errors.startTime ? 'border-error-500' : 'border-neutral-300'}
              `}
            />
            {errors.startTime && (
              <p className="mt-1 text-sm text-error-600">{errors.startTime}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="endTime"
              className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-1"
            >
              Heure de fin *
            </label>
            <input
              type="time"
              id="endTime"
              name="endTime"
              value={formData.endTime}
              onChange={handleInputChange}
              disabled={loading}
              className={`
                w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent
                disabled:opacity-50 disabled:cursor-not-allowed
                dark:bg-dark-surface dark:border-dark-border dark:text-dark-text
                ${errors.endTime ? 'border-error-500' : 'border-neutral-300'}
              `}
            />
            {errors.endTime && (
              <p className="mt-1 text-sm text-error-600">{errors.endTime}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="reason"
              className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-1"
            >
              Motif (optionnel)
            </label>
            <input
              type="text"
              id="reason"
              name="reason"
              value={formData.reason}
              onChange={handleInputChange}
              disabled={loading}
              placeholder="ex. Consultation"
              className="
                w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent
                disabled:opacity-50 disabled:cursor-not-allowed
                dark:bg-dark-surface dark:border-dark-border dark:text-dark-text
              "
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="outline" onClick={handleClose} disabled={loading}>
              Annuler
            </Button>
            <Button type="submit" variant="success" disabled={loading}>
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Ajout...
                </>
              ) : (
                'Ajouter'
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AddSlotModal;