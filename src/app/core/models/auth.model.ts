export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthUser {
  id: number;
  email: string;
  rol: 'ADOPTANTE' | 'ALBERGUE';
  nombre: string;
}

export interface AuthResponse {
  token: string;
  tipo: string;
  expiraEn: number;
  usuario: AuthUser;
}

export interface AuthFieldError {
  campo: string;
  mensaje: string;
}

export interface AuthErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  errores?: AuthFieldError[];
}
