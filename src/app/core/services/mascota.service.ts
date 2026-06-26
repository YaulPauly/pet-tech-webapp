import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import {
  ActualizarMascotaRequest,
  CrearMascotaRequest,
  MascotaCreadaDto,
  MascotaDto,
  MascotaQueryParams,
} from '../models/mascota.model';
import { mapAuthApiError } from '../utils/auth-api-error.util';

const API_URL = environment.apiUrl;

@Injectable({ providedIn: 'root' })
export class MascotaService {
  private readonly http = inject(HttpClient);

  list(filters: MascotaQueryParams = {}): Observable<MascotaDto[]> {
    let params = new HttpParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, `${value}`);
      }
    });

    return this.http.get<MascotaDto[]>(`${API_URL}/mascotas`, { params }).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }

  getById(id: number): Observable<MascotaDto> {
    return this.http.get<MascotaDto>(`${API_URL}/mascotas/${id}`).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }

  getByShelter(albergueId: number): Observable<MascotaDto[]> {
    return this.http.get<MascotaDto[]>(`${API_URL}/mascotas/albergue/${albergueId}`).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }

  create(payload: CrearMascotaRequest): Observable<MascotaCreadaDto> {
    return this.http.post<MascotaCreadaDto>(`${API_URL}/mascotas`, payload).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }

  update(id: number, payload: ActualizarMascotaRequest): Observable<MascotaDto> {
    return this.http.put<MascotaDto>(`${API_URL}/mascotas/${id}`, payload).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/mascotas/${id}`).pipe(
      catchError((error: HttpErrorResponse) => throwError(() => mapAuthApiError(error))),
    );
  }
}
