import { isAxiosError } from 'axios';

interface ApiErrorResponse {
  mensagem?: string;
  message?: string;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export function normalizeApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }

  if (isAxiosError<ApiErrorResponse>(error)) {
    if (!error.response) {
      return new ApiError('Não foi possível estabelecer comunicação com o servidor.');
    }

    const { status, data } = error.response;

    const rawMessage = data?.mensagem ?? data?.message;

    const message =
      typeof rawMessage === 'string' && rawMessage.trim() ? rawMessage : getDefaultMessage(status);

    return new ApiError(message, status);
  }

  return new ApiError('Ocorreu um erro inesperado.');
}

function getDefaultMessage(status: number): string {
  switch (status) {
    case 400:
      return 'Dados inválidos.';
    case 401:
      return 'Não autorizado.';
    case 403:
      return 'Acesso negado.';
    case 404:
      return 'Recurso não encontrado.';
    case 409:
      return 'Não foi possível realizar a operação devido a um conflito.';
    case 422:
      return 'Não foi possível processar os dados informados.';
    case 500:
      return 'Erro interno do servidor.';
    default:
      return 'Não foi possível realizar a operação.';
  }
}
