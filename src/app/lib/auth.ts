import { api } from './api';
import { AuthResponse, RegisterData, LoginData, User } from '@/app/types';
import Cookies from 'js-cookie';

export const authService = {
  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', data);
    if (response.data.data.token) {
      Cookies.set('token', response.data.data.token, { expires: 7 });
    }
    return response.data;
  },

  async login(data: LoginData): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', data);
    if (response.data.data.token) {
      Cookies.set('token', response.data.data.token, { expires: 7 });
    }
    return response.data;
  },

  async getProfile(): Promise<User> {
    const response = await api.get<{ success: boolean; data: User }>('/auth/me');
    return response.data.data;
  },

  logout() {
    Cookies.remove('token');
    window.location.href = '/login';
  },

  isAuthenticated(): boolean {
    return !!Cookies.get('token');
  },
};