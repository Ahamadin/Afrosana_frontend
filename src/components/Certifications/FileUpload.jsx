import React from 'react';
import { Upload } from 'lucide-react';

const FileUpload = ({ value, onChange }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
        Document (PDF, JPG, PNG)
      </label>
      <div className="border-2 border-dashed border-neutral-300 dark:border-dark-border rounded-lg p-6 text-center">
        <Upload className="w-8 h-8 text-neutral-400 mx-auto mb-2" />
        <p className="text-sm text-neutral-600 dark:text-dark-textSecondary">
          Cliquez pour télécharger ou glissez-déposez votre fichier
        </p>
        <input
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={(e) => onChange(e.target.files[0])}
          className="hidden"
        />
        {value && (
          <p className="text-xs text-primary-600 dark:text-primary-400 mt-2">
            Fichier sélectionné: {value.name}
          </p>
        )}
      </div>
    </div>
  );
};

export default FileUpload;