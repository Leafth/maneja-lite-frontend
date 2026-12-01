export interface LoginRequestDTO {
  email: string;
  senha: string;
}

export interface RegisterRequestDTO {
  nome: string;
  email: string;
  senha: string;
}

export interface UserResponseDTO {
  id: string;
  nome: string;
  email: string;
}

export interface LoginResponseDTO {
  token: string;
  usuario: UserResponseDTO;
}

export interface RegisterResponseDTO extends UserResponseDTO {
  createdAt: string;
  updatedAt: string;
}
