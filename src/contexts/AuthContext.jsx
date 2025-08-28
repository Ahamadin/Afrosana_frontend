import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../config/axiosConfig';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('userData');
    console.log('Initial user from localStorage:', storedUser ? JSON.parse(storedUser) : null);
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const token = localStorage.getItem('authToken');
    console.log('Initial authToken from localStorage:', { tokenExists: !!token, token });
    return !!token;
  });
  const [currentPage, setCurrentPage] = useState('home');
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  const fetchProfile = async () => {
    try {
      // Étape 1 : Récupérer le profil utilisateur
      console.log('Fetching user profile from /users/profile');
      const userResponse = await api.get('/users/profile');
      const userData = userResponse.data.data.user;
      console.log('User profile fetched successfully:', userData);

      // Vérifier si id ou userId est présent
      if (!userData.id && !userData.userId) {
        console.warn('User profile response does not contain id or userId:', userData);
      }
      // Normaliser l'utilisateur
      const normalizedUser = { ...userData, id: userData.id || userData.userId };

      // Étape 2 : Tenter de récupérer le profil professionnel (optionnel)
      let professionalData = null;
      try {
        console.log('Fetching professional profile from /professionnelFiche/me/profile');
        const professionalResponse = await api.get('/professionnelFiche/me/profile');
        professionalData = professionalResponse.data.data;
        console.log('Professional profile fetched successfully:', professionalData);
      } catch (professionalError) {
        console.warn('Erreur lors de la récupération du profil professionnel:', {
          message: professionalError.message,
          response: professionalError.response?.data,
          status: professionalError.response?.status,
        });
        // Ne pas échouer complètement, juste loguer l'erreur
      }

      // Étape 3 : Fusionner les données
      const mergedUserData = {
        ...normalizedUser,
        professionalProfile: professionalData, // Peut être null si l'appel a échoué
      };

      setUser(mergedUserData);
      localStorage.setItem('userData', JSON.stringify(mergedUserData));
      setIsAuthenticated(true);
      setAuthError(null);
      return { user: userResponse.data, professional: professionalData };
    } catch (error) {
      console.error('Erreur lors de la récupération du profil utilisateur:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      setAuthError(error.response?.data?.message || 'Erreur lors de la récupération du profil utilisateur');
      setIsAuthenticated(false);
      setUser(null);
      localStorage.removeItem('userData');
      throw error;
    }
  };

  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('authToken');
      console.log('Token found in localStorage:', { tokenExists: !!token, token });

      if (token) {
        try {
          const decoded = jwtDecode(token);
          console.log('Decoded token:', decoded);
          if (decoded.exp * 1000 > Date.now()) {
            await fetchProfile();
          } else {
            console.warn('Token expiré:', decoded);
            localStorage.removeItem('authToken');
            localStorage.removeItem('userData');
            setIsAuthenticated(false);
            setUser(null);
            setAuthError('Token expiré');
          }
        } catch (error) {
          console.error('Erreur lors de la validation du token:', error);
          localStorage.removeItem('authToken');
          localStorage.removeItem('userData');
          setIsAuthenticated(false);
          setUser(null);
          setAuthError('Token invalide');
        }
      } else {
        console.log('Aucun token trouvé dans localStorage');
        setIsAuthenticated(false);
        setUser(null);
        setAuthError('Aucun token disponible');
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      console.log('Tentative de connexion avec:', email);
      const response = await api.post('/users/health-professionals/login', { email, password });
      const { token, user: loginUser } = response.data.data;
      console.log('Connexion réussie:', { token, user: loginUser });
      const normalizedUser = { ...loginUser, id: loginUser.id || loginUser.userId };
      localStorage.setItem('authToken', token);
      localStorage.setItem('userData', JSON.stringify(normalizedUser));
      setUser(normalizedUser);
      setIsAuthenticated(true);
      setCurrentPage('dashboard');
      setAuthError(null);
      await fetchProfile();
      return response.data;
    } catch (error) {
      console.error('Erreur de connexion:', error.response?.data || error.message);
      setAuthError(error.response?.data?.message || 'Erreur de connexion');
      throw error;
    }
  };

  const logout = () => {
    console.log('Déconnexion de l\'utilisateur');
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setUser(null);
    setIsAuthenticated(false);
    setCurrentPage('home');
    setAuthError(null);
  };

  const quickLogin = async () => {
    try {
      const response = await login('fatou.diallo@afrosana.fr', 'Passer123/');
      console.log('Connexion rapide réussie:', response);
      return response;
    } catch (error) {
      console.error('Erreur de connexion rapide:', error);
      setAuthError(error.message);
      throw error;
    }
  };

  const navigateToPage = (page) => {
    console.log('Navigating to page:', page);
    if (!isAuthenticated) {
      setCurrentPage(page);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        currentPage,
        login,
        logout,
        quickLogin,
        setCurrentPage,
        navigateToPage,
        loading,
        fetchProfile,
        authError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;