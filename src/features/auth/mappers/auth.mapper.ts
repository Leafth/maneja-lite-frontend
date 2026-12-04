import type {
  LoginRequestDTO,
  LoginResponseDTO,
  RegisterRequestDTO,
  UserResponseDTO,
} from '../dtos/auth.dto';

import type { AuthSession, LoginCredentials, RegisterCredentials, User } from '../types/auth.types';

export function toLoginRequestDTO(credentials: LoginCredentials): LoginRequestDTO {
  return {
    email: credentials.email,
    senha: credentials.password,
  };
}

export function toRegisterRequestDTO(credentials: RegisterCredentials): RegisterRequestDTO {
  return {
    nome: credentials.name,
    email: credentials.email,
    senha: credentials.password,
  };
}

export function toUser(dto: UserResponseDTO): User {
  return {
    id: dto.id,
    name: dto.nome,
    email: dto.email,
  };
}

export function toAuthSession(dto: LoginResponseDTO): AuthSession {
  return {
    accessToken: dto.token,
    user: toUser(dto.usuario),
  };
}
