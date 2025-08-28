import React from 'react';
import { Eye, Download, ExternalLink } from 'lucide-react';
import Button from '../ui/Button';

const CertificationActions = ({ certification, onAction }) => {
  return (
    <div className="flex space-x-2">
      <Button variant="ghost" size="sm" onClick={() => onAction(certification.id, 'view')}>
        <Eye className="w-4 h-4" />
      </Button>
      <Button variant="outline" size="sm" onClick={() => onAction(certification.id, 'download')}>
        <Download className="w-4 h-4" />
      </Button>
      {certification.verificationUrl && (
        <Button variant="ghost" size="sm" onClick={() => onAction(certification.id, 'verify')}>
          <ExternalLink className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
};

export default CertificationActions;
