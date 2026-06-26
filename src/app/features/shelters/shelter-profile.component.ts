import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { ButtonModule } from 'primeng/button';

import { AlbergueDto } from '../../core/models/albergue.model';
import { AuthErrorResponse } from '../../core/models/auth.model';
import { AlbergueService } from '../../core/services/albergue.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-shelter-profile',
  imports: [RouterLink, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="px-4 py-8 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-5xl space-y-6">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p class="text-sm font-medium uppercase tracking-[0.16em] text-[var(--app-green)]">Mi albergue</p>
            <h1 class="text-3xl font-semibold tracking-tight text-slate-900">Perfil del albergue</h1>
          </div>
          <div class="flex flex-wrap gap-3">
            <p-button
              label="Editar perfil"
              routerLink="/mi-albergue/editar"
              styleClass="rounded-full !border-[var(--app-blue)] !bg-[var(--app-blue)]"
            />
            <p-button
              label="Publicar mascota"
              routerLink="/mascotas/nueva"
              styleClass="rounded-full !border-[var(--app-green)] !bg-[var(--app-green)]"
            />
            <p-button
              label="Eliminar albergue"
              severity="danger"
              [outlined]="true"
              [loading]="deleting()"
              (onClick)="deleteProfile()"
              styleClass="rounded-full"
            />
          </div>
        </div>

        @if (successMessage()) {
          <div class="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {{ successMessage() }}
          </div>
        }

        @if (loading()) {
          <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">
            Cargando tu perfil...
          </div>
        } @else if (errorMessage()) {
          <div class="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
            {{ errorMessage() }}
          </div>
        } @else if (profile()) {
          <section class="rounded-2xl bg-white p-6 shadow-sm">
            <div class="flex flex-col gap-6 lg:flex-row">
              <img
                [src]="profile()!.logoUrl || placeholderImage"
                [alt]="profile()!.nombre"
                class="h-40 w-40 rounded-2xl object-cover"
              />
              <div class="grid flex-1 gap-5 md:grid-cols-2">
                <div>
                  <p class="label">Nombre</p>
                  <p class="value">{{ profile()!.nombre }}</p>
                </div>
                <div>
                  <p class="label">Estado</p>
                  <p class="value">{{ profile()!.estado }}</p>
                </div>
                <div>
                  <p class="label">RUC</p>
                  <p class="value">{{ profile()!.ruc }}</p>
                </div>
                <div>
                  <p class="label">Año de fundacion</p>
                  <p class="value">{{ profile()!.anioFundacion }}</p>
                </div>
                <div>
                  <p class="label">Departamento</p>
                  <p class="value">{{ profile()!.departamento }}</p>
                </div>
                <div>
                  <p class="label">Provincia</p>
                  <p class="value">{{ profile()!.provincia }}</p>
                </div>
                <div>
                  <p class="label">Distrito</p>
                  <p class="value">{{ profile()!.distrito }}</p>
                </div>
                <div>
                  <p class="label">Celular</p>
                  <p class="value">{{ profile()!.celular || 'No registrado' }}</p>
                </div>
                <div>
                  <p class="label">Telefono fijo</p>
                  <p class="value">{{ profile()!.telefonoFijo || 'No registrado' }}</p>
                </div>
                <div>
                  <p class="label">Email de contacto</p>
                  <p class="value">{{ profile()!.emailContacto }}</p>
                </div>
                <div class="md:col-span-2">
                  <p class="label">Direccion</p>
                  <p class="value">{{ profile()!.direccion }}</p>
                </div>
                <div class="md:col-span-2">
                  <p class="label">Descripcion</p>
                  <p class="value">{{ profile()!.descripcion }}</p>
                </div>
                <div>
                  <p class="label">Responsable</p>
                  <p class="value">{{ profile()!.responsableNombres }} {{ profile()!.responsableApellidos }}</p>
                </div>
                <div>
                  <p class="label">Cargo</p>
                  <p class="value">{{ profile()!.responsableCargo }}</p>
                </div>
              </div>
            </div>

            <div class="mt-6 flex flex-wrap gap-3">
              <a
                [routerLink]="['/refugios', profile()!.id]"
                class="inline-flex items-center gap-2 text-sm font-medium text-[var(--app-blue)] hover:underline"
              >
                Ver perfil publico
              </a>
              <a
                [routerLink]="['/refugios', profile()!.id, 'mascotas']"
                class="inline-flex items-center gap-2 text-sm font-medium text-[var(--app-blue)] hover:underline"
              >
                Ver mascotas publicadas
              </a>
            </div>
          </section>
        }
      </div>
    </section>
  `,
  styles: [`
    .label {
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #64748b;
    }

    .value {
      margin-top: 0.35rem;
      font-size: 1rem;
      color: #0f172a;
    }
  `],
})
export class ShelterProfileComponent {
  private readonly albergueService = inject(AlbergueService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly profile = signal<AlbergueDto | null>(null);
  protected readonly loading = signal(true);
  protected readonly deleting = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly successMessage = signal<string>(history.state?.message ?? '');
  protected readonly placeholderImage =
    'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80';

  constructor() {
    this.loadProfile();
  }

  protected deleteProfile(): void {
    const profile = this.profile();

    if (!profile || !window.confirm('Se eliminara el perfil del albergue. ¿Deseas continuar?')) {
      return;
    }

    this.deleting.set(true);
    this.albergueService
      .delete(profile.id)
      .pipe(finalize(() => this.deleting.set(false)))
      .subscribe({
        next: () => {
          this.authService.logout();
          void this.router.navigate(['/']);
        },
        error: (error: AuthErrorResponse) => this.errorMessage.set(error.message),
      });
  }

  private loadProfile(): void {
    const userId = this.authService.getCurrentUser()?.id;

    if (!userId) {
      this.loading.set(false);
      this.errorMessage.set('No hay una sesion activa.');
      return;
    }

    this.albergueService
      .getByUserId(userId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (profile) => this.profile.set(profile),
        error: (error: AuthErrorResponse) => this.errorMessage.set(error.message),
      });
  }
}
