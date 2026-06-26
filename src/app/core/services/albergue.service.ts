import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import {
  ActualizarAlbergueRequest,
  AlbergueDto,
} from '../models/albergue.model';
import { mapAuthApiError } from '../utils/auth-api-error.util';

const API_URL = environment.apiUrl;

@Injectable({ providedIn: 'root' })
export class AlbergueService {
  private readonly http = inject(HttpClient);

  list(): Observable<AlbergueDto[]> {
    return this.http.get<AlbergueDto[]>(`${API_URL}/albergues`).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }

  getById(id: number): Observable<AlbergueDto> {
    return this.http.get<AlbergueDto>(`${API_URL}/albergues/${id}`).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }

  getByUserId(usuarioId: number): Observable<AlbergueDto> {
    return this.http.get<AlbergueDto>(`${API_URL}/albergues/usuario/${usuarioId}`).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }

  update(id: number, payload: ActualizarAlbergueRequest): Observable<AlbergueDto> {
    return this.http.put<AlbergueDto>(`${API_URL}/albergues/${id}`, payload).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/albergues/${id}`).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }
}
