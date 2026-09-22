import { api } from './axios';
import type { AuthResponse } from '../types/usuario';

export interface LoginDTO {
  email: string;
  senha: string;
}

export const authService = {
  login: async (credentials: LoginDTO): Promise<AuthResponse> => {
    // Ajuste a rota conforme o endpoint de login do seu Spring Boot (ex: /auth/login ou /login)
    const response = await api.post<AuthResponse>('/auth/login', credentials);
    return response.data;
  },
};