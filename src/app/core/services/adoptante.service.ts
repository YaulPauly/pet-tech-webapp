import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import {
  ActualizarAdoptanteRequest,
  AdoptanteDto,
} from '../models/adoptante.model';
import { mapAuthApiError } from '../utils/auth-api-error.util';

const API_URL = environment.apiUrl;

@Injectable({ providedIn: 'root' })
export class AdoptanteService {
  private readonly http = inject(HttpClient);

  getById(id: number): Observable<AdoptanteDto> {
    return this.http.get<AdoptanteDto>(`${API_URL}/adoptantes/${id}`).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }

  getByUserId(usuarioId: number): Observable<AdoptanteDto> {
    return this.http.get<AdoptanteDto>(`${API_URL}/adoptantes/usuario/${usuarioId}`).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }

  update(id: number, payload: ActualizarAdoptanteRequest): Observable<AdoptanteDto> {
    return this.http.put<AdoptanteDto>(`${API_URL}/adoptantes/${id}`, payload).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/adoptantes/${id}`).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }
}
