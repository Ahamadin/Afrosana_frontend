import React, { useState } from 'react';
import { Heart, ArrowLeft, Mail, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const ForgotPassword = () => {
  const { setCurrentPage } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulation d'envoi d'email
    setTimeout(() => {
      setEmailSent(true);
      setLoading(false);
    }, 2000);
  };

  if (emailSent) {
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
              Email envoyé !
            </h1>
            <p className="text-neutral-600 dark:text-dark-textSecondary mb-8">
              Nous avons envoyé un lien de réinitialisation à <strong>{email}</strong>. 
              Vérifiez votre boîte email et suivez les instructions.
            </p>
            <div className="space-y-4">
              <Button variant="primary" onClick={() => setCurrentPage('login')} className="w-full">
                Retour à la connexion
              </Button>
              <Button variant="ghost" onClick={() => setEmailSent(false)} className="w-full">
                Renvoyer l'email
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-dark-bg dark:via-dark-bg dark:to-dark-surface flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <button 
            onClick={() => setCurrentPage('login')}
            className="inline-flex items-center text-neutral-600 dark:text-dark-textSecondary hover:text-neutral-900 dark:hover:text-dark-text mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour à la connexion
          </button>
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
              <Heart className="w-7 h-7 text-white" />
            </div>
            <span className="text-3xl font-bold text-neutral-900 dark:text-dark-text">AfroSana</span>
          </div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-dark-text mb-2">
            Mot de passe oublié ?
          </h1>
          <p className="text-neutral-600 dark:text-dark-textSecondary">
            Pas de problème ! Entrez votre email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
                Adresse email
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 pl-12 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="votre@email.com"
                  required
                />
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
              </div>
            </div>

            <Button 
              type="submit" 
              variant="primary" 
              className="w-full py-3"
              disabled={loading}
            >
              {loading ? 'Envoi en cours...' : 'Envoyer le lien'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-neutral-600 dark:text-dark-textSecondary">
              Vous vous souvenez de votre mot de passe ?{' '}
              <button
                onClick={() => setCurrentPage('login')}
                className="text-primary-600 dark:text-primary-400 hover:underline font-medium"
              >
                Se connecter
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ForgotPassword;