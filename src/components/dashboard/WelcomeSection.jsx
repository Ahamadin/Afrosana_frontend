import React, { useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Calendar, Video, CheckCircle, Star } from 'lucide-react';
import Button from '../ui/Button';

const WelcomeSection = ({ todayCount }) => {
  const { user, loading, fetchProfile } = useAuth();

  // Forcer la récupération du profil si l'utilisateur n'est pas chargé
  useEffect(() => {
    if (!user && !loading) {
      fetchProfile().catch((error) => {
        console.error('Erreur lors de la récupération du profil dans WelcomeSection:', error);
      });
    }
  }, [user, loading, fetchProfile]);

  if (loading) return <div className="bg-gray-200 rounded-2xl p-8 text-center">Chargement...</div>;
  if (!user) return <div className="bg-red-200 rounded-2xl p-8 text-center">Utilisateur non connecté</div>;

  const doctorName = `Dr. ${user?.firstName || 'Utilisateur'} ${user?.lastName || ''}`.trim();
  const isVerified = user?.validationStatus === 'approved';

  return (
    <div className="bg-gradient-to-br from-primary-500 via-primary-600 to-accent-600 rounded-2xl p-8 text-white relative overflow-hidden">
      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Bonjour, {doctorName} !</h1>
            <p className="text-primary-100 text-lg mb-4">
              Vous avez <span className="font-semibold">{todayCount} consultation{todayCount !== 1 ? 's' : ''}</span> aujourd'hui
            </p>
            <div className="flex items-center space-x-4 text-sm">
              {isVerified && (
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  <span>Profil vérifié</span>
                </div>
              )}
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-2 fill-current" />
                <span>4.9/5 (127 avis)</span>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">Actions rapides</h3>
              <div className="space-y-3">
                <Button variant="secondary" size="sm" className="w-full justify-start">
                  <Calendar className="w-4 h-4" />
                  Voir planning
                </Button>
                <Button variant="secondary" size="sm" className="w-full justify-start">
                  <Video className="w-4 h-4" />
                  Démarrer téléconsult
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-32 h-32 bg-accent-400/20 rounded-full blur-2xl"></div>
    </div>
  );
};

export default WelcomeSection;