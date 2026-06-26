import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { AuthErrorResponse, AuthResponse } from '../models/auth.model';
import { RegisterAdopterRequest } from '../models/adopter-registration.model';
import { RegisterShelterRequest } from '../models/shelter-registration.model';
import { mapAuthApiError } from '../utils/auth-api-error.util';
import { AuthService } from './auth.service';

const API_URL = environment.apiUrl;

@Injectable({ providedIn: 'root' })
export class RegistrationService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);

  registerAdopter(payload: RegisterAdopterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${API_URL}/auth/register/adoptante`,
      this.sanitizeAdopterPayload(payload),
    ).pipe(
      tap((response) => this.authService.persistSession(response)),
      catchError((error: HttpErrorResponse) => this.handleError(error)),
    );
  }

  registerShelter(payload: RegisterShelterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${API_URL}/auth/register/albergue`,
      this.sanitizeShelterPayload(payload),
    ).pipe(
      tap((response) => this.authService.persistSession(response)),
      catchError((error: HttpErrorResponse) => this.handleError(error)),
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    return throwError(() =>
      mapAuthApiError(error, 'No tienes permisos para completar el registro.'),
    );
  }

  private sanitizeAdopterPayload(payload: RegisterAdopterRequest): RegisterAdopterRequest {
    return {
      ...payload,
      nombres: payload.nombres.trim(),
      apellidos: payload.apellidos.trim(),
      dni: payload.dni.trim(),
      fechaNacimiento: payload.fechaNacimiento.trim(),
      celular: payload.celular.trim(),
      departamento: payload.departamento.trim(),
      provincia: payload.provincia.trim(),
      distrito: payload.distrito.trim(),
      direccion: payload.direccion.trim(),
      email: payload.email.trim(),
      password: payload.password.trim(),
      confirmPassword: payload.confirmPassword.trim(),
    };
  }

  private sanitizeShelterPayload(payload: RegisterShelterRequest): RegisterShelterRequest {
    return {
      ...payload,
      logoUrl: this.toOptionalString(payload.logoUrl),
      nombre: payload.nombre.trim(),
      ruc: this.toOptionalString(payload.ruc),
      departamento: payload.departamento.trim(),
      provincia: payload.provincia.trim(),
      distrito: payload.distrito.trim(),
      direccion: payload.direccion.trim(),
      telefonoFijo: this.toOptionalString(payload.telefonoFijo),
      celular: payload.celular.trim(),
      emailContacto: payload.emailContacto.trim(),
      descripcion: payload.descripcion.trim(),
      sitioWeb: this.toOptionalString(payload.sitioWeb),
      responsableNombres: payload.responsableNombres.trim(),
      responsableApellidos: payload.responsableApellidos.trim(),
      responsableDni: payload.responsableDni.trim(),
      responsableCargo: payload.responsableCargo.trim(),
      responsableEmail: payload.responsableEmail.trim(),
      password: payload.password.trim(),
      confirmPassword: payload.confirmPassword.trim(),
    };
  }

  private toOptionalString(value: string | undefined): string | undefined {
    const trimmedValue = value?.trim();
    return trimmedValue ? trimmedValue : undefined;
  }
}
