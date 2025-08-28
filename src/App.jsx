// App.jsx
import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Dashboard from './pages/Dashboard';
import Appointments from './pages/Appointments';
import Availability from './pages/Availability';
import Teleconsultations from './pages/Teleconsultations';
import Patients from './pages/Patients';
import Groups from './pages/Groups';
import Events from './pages/Events';
import Analytics from './pages/Analytics';
import Certifications from './pages/Certifications';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

const PublicApp = () => {
  const { currentPage, setCurrentPage } = useAuth();
  const activePage = currentPage || 'home';

  const renderPublicPage = () => {
    console.log('Rendering public page:', activePage);
    switch (activePage) {
      case 'home':
        return <Home />;
      case 'login':
        return <Login />;
      case 'register':
        return <Register />;
      case 'forgot-password':
        return <ForgotPassword />;
      case 'reset-password':
        return <ResetPassword />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="flex-1">{renderPublicPage()}</main>
    </div>
  );
};

const AuthenticatedApp = () => {
  const { isAuthenticated, setCurrentPage } = useAuth();
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  React.useEffect(() => {
    if (!isAuthenticated) {
      console.log('Utilisateur non authentifié, redirection vers login');
      setCurrentPage('login');
    }
  }, [isAuthenticated, setCurrentPage]);

  const renderPage = () => {
    console.log('Rendering authenticated page, activeTab:', activeTab);
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'appointments':
        return <Appointments />;
      case 'availability':
        return <Availability />;
      case 'teleconsultations':
        return <Teleconsultations />;
      case 'patients':
        return <Patients />;
      case 'groups':
        return <Groups />;
      case 'events':
        return <Events />;
      case 'analytics':
        return <Analytics />;
      case 'certifications':
        return <Certifications />;
      case 'notifications':
        return <Notifications />;
      case 'profile':
        return <Profile />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-dark-bg">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      <div className="lg:pl-26 flex-1 flex flex-col overflow-hidden">
        <Header setIsOpen={setSidebarOpen} activeTab={activeTab} />
        <main className="p-6 flex-1 overflow-y-auto">{renderPage()}</main>
      </div>
    </div>
  );
};

const AppContent = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Chargement...</div>;
  }

  return isAuthenticated ? <AuthenticatedApp /> : <PublicApp />;
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;