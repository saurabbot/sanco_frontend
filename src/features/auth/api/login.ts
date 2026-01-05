import { api } from '@/lib/axios';
import type { LoginCredentials, AuthResponse } from '../types';

export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  return api.post('/api/v1/auth/login', credentials);
};
