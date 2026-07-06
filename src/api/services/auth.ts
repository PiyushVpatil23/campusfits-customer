import apiClient from '../client';
import { User, UserProfile } from '../../types';

export const authService = {
  /**
   * Performs student auth request.
   */
  login: async (email: string, password?: string, name?: string): Promise<UserProfile> => {
    const response = await apiClient.post<UserProfile & { token: string }>('/auth/login', { email, password, name });
    return response.data;
  },

  /**
   * Fetches full profile of the logged-in student.
   */
  getProfile: async (): Promise<UserProfile> => {
    const response = await apiClient.get<UserProfile>('/auth/profile');
    return response.data;
  },

  /**
   * Submit editorial contacts.
   */
  submitContact: async (name: string, email: string, message: string): Promise<{ success: boolean }> => {
    const response = await apiClient.post<{ success: boolean }>('/contact/submit', { name, email, message });
    return response.data;
  },

  /**
   * Update student profile specifications.
   */
  updateProfile: async (name: string, email: string, university: string): Promise<UserProfile> => {
    const response = await apiClient.post<UserProfile>('/profile/update', { name, email, university });
    return response.data;
  },

  /**
   * Toggle student wishlist items statefully on server.
   */
  toggleWishlist: async (productId: string): Promise<UserProfile> => {
    const response = await apiClient.post<UserProfile>('/profile/wishlist', { productId });
    return response.data;
  }
};
