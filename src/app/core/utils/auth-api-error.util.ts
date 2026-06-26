import { HttpErrorResponse } from '@angular/common/http';

import { AuthErrorResponse } from '../models/auth.model';

export function mapAuthApiError(
  err: HttpErrorResponse,
  unauthorizedMessage = 'No tienes permisos para realizar esta acción.',
): AuthErrorResponse {
  if (err.status === 401) {
    return {
      timestamp: new Date().toISOString(),
      status: 401,
      error: 'Unauthorized',
      message: unauthorizedMessage,
    };
  }

  if (err.status === 0) {
    return {
      timestamp: new Date().toISOString(),
      status: 0,
      error: 'Network Error',
      message: 'No se pudo conectar al servidor. Intenta de nuevo.',
    };
  }

  const body = err.error as Partial<AuthErrorResponse> | null;

  return {
    timestamp: body?.timestamp ?? new Date().toISOString(),
    status: err.status,
    error: body?.error ?? `HTTP ${err.status}`,
    message: body?.message ?? 'Ocurrió un error inesperado. Intenta de nuevo.',
    errores: body?.errores,
  };
}

export function getAuthFieldErrors(error: AuthErrorResponse | null | undefined): Record<string, string> {
  if (!error?.errores?.length) {
    return {};
  }

  return error.errores.reduce<Record<string, string>>((acc, item) => {
    acc[item.campo] = item.mensaje;
    return acc;
  }, {});
}
