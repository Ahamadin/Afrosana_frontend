import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Video, 
  BarChart3, 
  User, 
  Settings,
  Stethoscope,
  MessageSquare,
  CalendarDays,
  FileText,
  Award,
  Bell
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const menuItems = [
  { icon: LayoutDashboard, label: 'Tableau de bord', id: 'dashboard', color: 'text-primary-500' },
  { icon: Calendar, label: 'Mes Rendez-vous', id: 'appointments', color: 'text-primary-500' },
  { icon: CalendarDays, label: 'Disponibilités', id: 'availability', color: 'text-primary-500' },
  { icon: Video, label: 'Téléconsultations', id: 'teleconsultations', color: 'text-primary-500' },
  { icon: Users, label: 'Mes Patients', id: 'patients', color: 'text-primary-500' },
  { icon: MessageSquare, label: 'Groupes & Communautés', id: 'groups', color: 'text-primary-500' },
  { icon: FileText, label: 'Événements Santé', id: 'events', color: 'text-primary-500' },
  { icon: BarChart3, label: 'Analyses & Statistiques', id: 'analytics', color: 'text-primary-500' },
  { icon: Award, label: 'Certifications', id: 'certifications', color: 'text-primary-500' },
  { icon: Bell, label: 'Notifications', id: 'notifications', color: 'text-primary-500' },
  { icon: User, label: 'Mon Profil Pro', id: 'profile', color: 'text-primary-500' },
  { icon: Settings, label: 'Paramètres', id: 'settings', color: 'text-primary-500' },
];

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const { user, logout } = useAuth();

  return (
    <>
      {/* Overlay mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 lg:hidden z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 w-72 bg-white dark:bg-dark-surface 
        border-r border-neutral-200 dark:border-dark-border
        transform transition-transform duration-300 ease-in-out z-50
        lg:translate-x-0 lg:static lg:z-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo & Status */}
          <div className="p-6 border-b border-neutral-200 dark:border-dark-border">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-neutral-900 dark:text-dark-text">
                  Afrosana
                </h1>
                <p className="text-xs text-primary-600 dark:text-primary-400 font-medium">
                  ESPACE PROFESSIONNEL
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 p-3 bg-success-50 dark:bg-success-500/10 rounded-lg">
              <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-success-700 dark:text-success-400">
                Statut: Actif
              </span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menuItems.map(({ icon: Icon, label, id, color }) => (
              <button
                key={id}
                onClick={() => {
                  setActiveTab(id);
                  setIsOpen(false);
                }}
                className={`
                  w-full flex items-center px-4 py-3 text-left rounded-xl
                  transition-all duration-200 group relative
                  ${activeTab === id
                    ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400 shadow-sm'
                    : 'text-neutral-600 dark:text-dark-textSecondary hover:bg-neutral-50 dark:hover:bg-dark-card hover:text-neutral-900 dark:hover:text-dark-text'
                  }
                `}
              >
                <Icon className={`w-5 h-5 mr-3 ${activeTab === id ? 'text-primary-500' : color}`} />
                <span className="font-medium text-sm">{label}</span>
                {activeTab === id && (
                  <div className="absolute right-3 w-2 h-2 bg-primary-500 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* User info */}
          <div className="p-4 border-t border-neutral-200 dark:border-dark-border">
            <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-500/5 dark:to-accent-500/5 rounded-xl">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">
                    {user?.firstName?.charAt(0) || 'U'}{user?.lastName?.charAt(0) || 'U'}
                  </span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success-500 rounded-full border-2 border-white"></div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-neutral-900 dark:text-dark-text truncate">
                  Dr. {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-primary-600 dark:text-primary-400 truncate">
                  {user?.userType === 'health_professional' ? 'Professionnel de santé' : 'Utilisateur'}
                </p>
                <div className="flex items-center mt-1">
                  <Award className="w-3 h-3 text-warning-500 mr-1" />
                  <span className="text-xs text-warning-600 dark:text-warning-400">
                    {user?.hasActiveSubscription ? 'Premium' : 'Standard'}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full mt-2 px-4 py-2 text-sm text-error-600 dark:text-error-400 hover:bg-error-50 dark:hover:bg-error-500/10 rounded-lg transition-colors"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;