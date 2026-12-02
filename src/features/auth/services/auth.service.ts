import { api } from '@/infrastructure/api';

import type { LoginResponseDTO, RegisterResponseDTO, UserResponseDTO } from '../dtos/auth.dto';

import {
  toAuthSession,
  toLoginRequestDTO,
  toRegisterRequestDTO,
  toUser,
} from '../mappers/auth.mapper';

import type { AuthSession, LoginCredentials, RegisterCredentials, User } from '../types/auth.types';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthSession> {
    const payload = toLoginRequestDTO(credentials);

    const { data } = await api.post<LoginResponseDTO>('/auth/login', payload);

    return toAuthSession(data);
  },

  async register(credentials: RegisterCredentials): Promise<User> {
    const payload = toRegisterRequestDTO(credentials);

    const { data } = await api.post<RegisterResponseDTO>('/auth/register', payload);

    return toUser(data);
  },

  async me(): Promise<User> {
    const { data } = await api.get<UserResponseDTO>('/auth/me');

    return toUser(data);
  },
};
