import React, { useState } from 'react';
import { Eye, EyeOff, Heart, ArrowLeft, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import api from '../config/axiosConfig'; // Importer l'instance axios configurée

const Register = () => {
  const { setCurrentPage } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Étape 1: Informations personnelles
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    dateOfBirth: '',
    country: '',
    preferredLanguage: '',
    // Étape 2: Sécurité
    password: '',
    confirmPassword: '',
    showPassword: false,
    acceptTerms: false,
    acceptMarketing: false,
    userType: 'health_professional' // Valeur fixe pour l'API
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fonction pour passer à l'étape suivante
  const handleNext = () => {
    if (currentStep < 2) {
      setCurrentStep(currentStep + 1);
    }
  };

  // Fonction pour revenir à l'étape précédente
  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Fonction pour soumettre le formulaire à l'API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null); // Réinitialiser les erreurs

    // Vérifier que les mots de passe correspondent
    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    // Vérifier que les conditions d'utilisation sont acceptées
    if (!formData.acceptTerms) {
      setError('Vous devez accepter les conditions d\'utilisation');
      return;
    }

    setLoading(true);

    // Préparer les données pour l'API
    const apiData = {
      email: formData.email,
      password: formData.password,
      firstName: formData.firstName,
      lastName: formData.lastName,
      country: formData.country,
      dateOfBirth: formData.dateOfBirth,
      phoneNumber: formData.phoneNumber,
      preferredLanguage: formData.preferredLanguage,
      userType: formData.userType
    };

    try {
      // Effectuer la requête POST à l'API en utilisant l'instance axios
      const response = await api.post('/auth/registerPro', apiData);

      // Traiter la réponse réussie
      console.log('Inscription réussie:', response.data);
      // Rediriger vers la page de connexion ou une page de confirmation
      setCurrentPage('login');
    } catch (error) {
      // Gérer les erreurs de l'API
      const errorMessage = error.response?.data?.message || 'Erreur lors de l\'inscription';
      console.error('Erreur d\'inscription:', error);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Étape 1: Collecte des informations personnelles
  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Prénom
          </label>
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            className="w-full px-4 py-3 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
            Nom
          </label>
          <input
            type="text"
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            className="w-full px-4 py-3 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
          Adresse email professionnelle
        </label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-3 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          placeholder="dr.nom@email.com"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
          Téléphone
        </label>
        <input
          type="tel"
          value={formData.phoneNumber}
          onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
          className="w-full px-4 py-3 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          placeholder="+221 77 123 45 67"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
          Date de naissance
        </label>
        <input
          type="date"
          value={formData.dateOfBirth}
          onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
          className="w-full px-4 py-3 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
          Pays
        </label>
        <input
          type="text"
          value={formData.country}
          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
          className="w-full px-4 py-3 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          placeholder="Sénégal"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
          Langue préférée
        </label>
        <select
          value={formData.preferredLanguage}
          onChange={(e) => setFormData({ ...formData, preferredLanguage: e.target.value })}
          className="w-full px-4 py-3 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          required
        >
          <option value="">Sélectionnez une langue</option>
          <option value="Français">Français</option>
          <option value="Anglais">Anglais</option>
          <option value="Wolof">Wolof</option>
        </select>
      </div>
    </div>
  );

  // Étape 2: Sécurité et confirmation
  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
          Mot de passe
        </label>
        <div className="relative">
          <input
            type={formData.showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full px-4 py-3 pr-12 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="Minimum 8 caractères"
            required
          />
          <button
            type="button"
            onClick={() => setFormData({ ...formData, showPassword: !formData.showPassword })}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
          >
            {formData.showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2">
          Confirmer le mot de passe
        </label>
        <input
          type="password"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          className="w-full px-4 py-3 border border-neutral-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary-500"
          placeholder="Répétez votre mot de passe"
          required
        />
      </div>

      <div className="space-y-4">
        <label className="flex items-start">
          <input
            type="checkbox"
            checked={formData.acceptTerms}
            onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
            className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500 mt-1"
            required
          />
          <span className="ml-3 text-sm text-neutral-600 dark:text-dark-textSecondary">
            J'accepte les <a href="#" className="text-primary-600 hover:underline">conditions d'utilisation</a> et la{' '}
            <a href="#" className="text-primary-600 hover:underline">politique de confidentialité</a>
          </span>
        </label>

        <label className="flex items-start">
          <input
            type="checkbox"
            checked={formData.acceptMarketing}
            onChange={(e) => setFormData({ ...formData, acceptMarketing: e.target.checked })}
            className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500 mt-1"
          />
          <span className="ml-3 text-sm text-neutral-600 dark:text-dark-textSecondary">
            J'accepte de recevoir des communications marketing par email
          </span>
        </label>
      </div>

      {error && (
        <div className="text-red-500 text-sm text-center">
          {error}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-dark-bg dark:via-dark-bg dark:to-dark-surface flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo et retour */}
        <div className="text-center mb-8">
          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center text-neutral-600 dark:text-dark-textSecondary hover:text-neutral-900 dark:hover:text-dark-text mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour à l'accueil
          </button>
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
              <Heart className="w-7 h-7 text-white" />
            </div>
            <span className="text-3xl font-bold text-neutral-900 dark:text-dark-text">AfroSana</span>
          </div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-dark-text mb-2">
            Créer votre compte
          </h1>
          <p className="text-neutral-600 dark:text-dark-textSecondary">
            Étape {currentStep} sur 2 - {currentStep === 1 ? 'Informations personnelles' : 'Sécurité'}
          </p>
        </div>

        {/* Barre de progression */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            {[1, 2].map((step) => (
              <div
                key={step}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  step === currentStep
                    ? 'bg-primary-500 text-white'
                    : step < currentStep
                    ? 'bg-success-500 text-white'
                    : 'bg-neutral-200 dark:bg-dark-border text-neutral-500'
                }`}
              >
                {step < currentStep ? <CheckCircle className="w-5 h-5" /> : step}
              </div>
            ))}
          </div>
          <div className="w-full bg-neutral-200 dark:bg-dark-border rounded-full h-2">
            <div
              className="bg-primary-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 2) * 100}%` }}
            ></div>
          </div>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit}>
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}

            <div className="flex space-x-4 mt-8">
              {currentStep > 1 && (
                <Button type="button" variant="outline" onClick={handlePrev} className="flex-1">
                  Précédent
                </Button>
              )}
              {currentStep < 2 ? (
                <Button type="button" variant="primary" onClick={handleNext} className="flex-1">
                  Suivant
                </Button>
              ) : (
                <Button
                  type="submit"
                  variant="primary"
                  className="flex-1"
                  disabled={loading || !formData.acceptTerms}
                >
                  {loading ? 'Création...' : 'Créer mon compte'}
                </Button>
              )}
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-neutral-600 dark:text-dark-textSecondary">
              Déjà un compte ?{' '}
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

export default Register;