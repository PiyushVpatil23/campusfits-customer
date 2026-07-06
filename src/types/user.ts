export interface User {
  id: string;
  email: string;
  name: string;
  university?: string;
  avatarUrl?: string;
  role: 'student' | 'admin' | 'guest';
}

export interface UserProfile extends User {
  joinedAt: string;
  wishlistIds: string[];
  savingsTotal: number;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
