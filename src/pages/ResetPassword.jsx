import React, { useState } from 'react';
import { Eye, EyeOff, Heart, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const ResetPassword = () => {
  const { setCurrentPage } = useAuth();
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
    showPassword: false
  });
  const [loading, setLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }

    setLoading(true);
    
    // Simulation de réinitialisation
    setTimeout(() => {
      setResetSuccess(true);
      setLoading(false);
    }, 2000);
  };

  if (resetSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-dark-bg dark:via-dark-bg dark:to-dark-surface flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <span className="text-3xl font-bold text-neutral-900 dark:text-dark-text">AfroSana</span>
            </div>
          </div>

          <Card className="p-8 text-center">
            <div className="w-16 h-16 bg-success-100 dark:bg-success-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-success-500" />
            </div>
            <h1 className="text-2xl font-bold text-neutral-900 dark:text-dark-text mb-4">
              Mot de passe réinitialisé !
            </h1>
            <p className="text-neutral-600 dark:text-dark-textSecondary mb-8">
              Votre mot de passe a été réinitialisé avec succès. 
              Vous pouvez maintenant vous connecter avec votre nouveau mot de passe.
            </p>
            <Button variant="primary" onClick={() => setCurrentPage('login')} className="w-full">
              Se connecter
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-dark-bg dark:via-dark-bg dark:to-dark-surface flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
              <Heart className="w-7 h-7 text-white" />
            </div>
            <span className="text-3xl font-bold text-neutral-900 dark:text-dark-text">AfroSana</span>
          </div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-dark-text mb-2">
            Nouveau mot de passe
          </h1>
          <p className="text-neutral-600 dark:text-dark-textSecondary">
            Choisissez un nouveau mot de passe sécurisé pour votre compte
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
                Nouveau mot de passe
              </label>
              <div className="relative">
                <input
                  type={formData.showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full px-4 py-3 pr-12 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Minimum 8 caractères"
                  required
                />
                <button
                  type="button"
                  onClick={() => setFormData({...formData, showPassword: !formData.showPassword})}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                >
                  {formData.showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
                Confirmer le nouveau mot de passe
              </label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                className="w-full px-4 py-3 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Répétez votre nouveau mot de passe"
                required
              />
            </div>

            <div className="bg-neutral-50 dark:bg-dark-surface rounded-lg p-4">
              <h4 className="text-sm font-semibold text-neutral-900 dark:text-dark-text mb-2">
                Votre mot de passe doit contenir :
              </h4>
              <ul className="text-sm text-neutral-600 dark:text-dark-textSecondary space-y-1">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-success-500 mr-2" />
                  Au moins 8 caractères
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-success-500 mr-2" />
                  Une lettre majuscule
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-success-500 mr-2" />
                  Un chiffre
                </li>
              </ul>
            </div>

            <Button 
              type="submit" 
              variant="primary" 
              className="w-full py-3"
              disabled={loading}
            >
              {loading ? 'Réinitialisation...' : 'Réinitialiser le mot de passe'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default ResetPassword;