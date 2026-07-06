import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserProfile } from '../types';
import { getLocalStorage, setLocalStorage } from '../utils/helpers';
import { authService } from '../api/services/auth';

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  activePage: 'search' | 'profile' | 'auth';
  setActivePage: (page: 'search' | 'profile' | 'auth') => void;
  login: (email: string, name?: string) => Promise<void>;
  logout: () => void;
  toggleWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  updateProfile: (name: string, email: string, university: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const GUEST_USER: User = {
  id: 'guest_101',
  email: 'guest@university.edu',
  name: 'Guest Student',
  university: 'Bangalore University',
  role: 'guest',
};

const DEFAULT_PROFILE: UserProfile = {
  ...GUEST_USER,
  joinedAt: new Date().toISOString(),
  wishlistIds: [],
  savingsTotal: 250,
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activePage, setActivePage] = useState<'search' | 'profile' | 'auth'>('search');

  useEffect(() => {
    const initializeAuth = async () => {
      setIsLoading(true);
      const savedProfile = getLocalStorage<UserProfile & { token?: string } | null>('student_profile', null);
      if (savedProfile && savedProfile.token) {
        try {
          // Set active token for the api client check
          localStorage.setItem('campusfits_jwt_token', savedProfile.token);
          
          // Verify with real backend API
          const fetchedProfile = await authService.getProfile();
          const syncedProfile = { ...fetchedProfile, token: savedProfile.token };
          setUser(syncedProfile);
          setProfile(syncedProfile);
          setLocalStorage('student_profile', syncedProfile);
        } catch (error) {
          console.warn('Session check failed or expired, resetting to guest', error);
          logout();
        }
      } else {
        setUser(GUEST_USER);
        setProfile(DEFAULT_PROFILE);
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email: string, name?: string) => {
    setIsLoading(true);
    try {
      const response = (await authService.login(email, undefined, name)) as UserProfile & { token?: string };
      setUser(response);
      setProfile(response);
      setLocalStorage('student_profile', response);
      if (response.token) {
        localStorage.setItem('campusfits_jwt_token', response.token);
      }
    } catch (err) {
      console.error('Failed backend student auth login', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = async (name: string, email: string, university: string) => {
    setIsLoading(true);
    try {
      const response = await authService.updateProfile(name, email, university);
      // Keep existing token
      const token = localStorage.getItem('campusfits_jwt_token');
      const updated = { ...response, token: token || undefined };
      setUser(updated);
      setProfile(updated);
      setLocalStorage('student_profile', updated);
    } catch (err) {
      console.error('Failed profile update', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setProfile(null);
    window.localStorage.removeItem('student_profile');
    window.localStorage.removeItem('campusfits_jwt_token');
    // Fall back to new guest
    setUser(GUEST_USER);
    setProfile(DEFAULT_PROFILE);
  };

  const toggleWishlist = async (productId: string) => {
    if (!profile) return;

    if (user && user.role !== 'guest') {
      try {
        const response = await authService.toggleWishlist(productId);
        const token = localStorage.getItem('campusfits_jwt_token');
        const updated = { ...response, token: token || undefined };
        setProfile(updated);
        setLocalStorage('student_profile', updated);
      } catch (err) {
        console.error('Failed to sync wishlist to backend', err);
      }
    } else {
      // Guest local-only toggle
      const currentWishlist = [...profile.wishlistIds];
      const index = currentWishlist.indexOf(productId);
      
      if (index >= 0) {
        currentWishlist.splice(index, 1);
      } else {
        currentWishlist.push(productId);
      }

      const updatedProfile: UserProfile = {
        ...profile,
        wishlistIds: currentWishlist,
      };

      setProfile(updatedProfile);
    }
  };

  const isInWishlist = (productId: string): boolean => {
    return profile?.wishlistIds.includes(productId) || false;
  };

  const isAuthenticated = user !== null && user.role !== 'guest';

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isAuthenticated,
        isLoading,
        activePage,
        setActivePage,
        login,
        logout,
        toggleWishlist,
        isInWishlist,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
