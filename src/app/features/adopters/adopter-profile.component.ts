import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { ButtonModule } from 'primeng/button';

import { AdoptanteDto } from '../../core/models/adoptante.model';
import { AuthErrorResponse } from '../../core/models/auth.model';
import { AdoptanteService } from '../../core/services/adoptante.service';
import { AuthService } from '../../core/services/auth.service';
import { getAdopterGenderLabel } from '../../core/utils/adopter-gender.util';

@Component({
  selector: 'app-adopter-profile',
  imports: [RouterLink, ButtonModule, DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="px-4 py-8 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-5xl space-y-6">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p class="text-sm font-medium uppercase tracking-[0.16em] text-[var(--app-green)]">Mi perfil</p>
            <h1 class="text-3xl font-semibold tracking-tight text-slate-900">Perfil de adoptante</h1>
          </div>
          <div class="flex flex-wrap gap-3">
            <p-button
              label="Editar perfil"
              routerLink="/mi-adoptante/editar"
              styleClass="rounded-full !border-[var(--app-green)] !bg-[var(--app-green)]"
            />
            <p-button
              label="Eliminar perfil"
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
            <div class="grid gap-5 md:grid-cols-2">
              <div>
                <p class="label">Nombres</p>
                <p class="value">{{ profile()!.nombres }} {{ profile()!.apellidos }}</p>
              </div>
              <div>
                <p class="label">DNI</p>
                <p class="value">{{ profile()!.dni }}</p>
              </div>
              <div>
                <p class="label">Fecha de nacimiento</p>
                <p class="value">{{ profile()!.fechaNacimiento }}</p>
              </div>
              <div>
                <p class="label">Genero</p>
                <p class="value">{{ genderLabel(profile()!.genero) }}</p>
              </div>
              <div>
                <p class="label">Celular</p>
                <p class="value">{{ profile()!.celular }}</p>
              </div>
              <div>
                <p class="label">Fecha de registro</p>
                <p class="value">{{ profile()!.fechaRegistro | date:'medium' }}</p>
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
              <div class="md:col-span-2">
                <p class="label">Direccion</p>
                <p class="value">{{ profile()!.direccion }}</p>
              </div>
            </div>
          </section>
        } @else {
          <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">
            No pudimos encontrar tu perfil de adoptante.
          </div>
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
export class AdopterProfileComponent {
  private readonly adoptanteService = inject(AdoptanteService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly profile = signal<AdoptanteDto | null>(null);
  protected readonly loading = signal(true);
  protected readonly deleting = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly successMessage = signal<string>(history.state?.message ?? '');
  protected readonly genderLabel = getAdopterGenderLabel;

  constructor() {
    this.loadProfile();
  }

  protected deleteProfile(): void {
    const profile = this.profile();

    if (!profile || !window.confirm('Se eliminara tu perfil de adoptante. ¿Deseas continuar?')) {
      return;
    }

    this.deleting.set(true);
    this.adoptanteService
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

    this.adoptanteService
      .getByUserId(userId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (profile) => this.profile.set(profile),
        error: (error: AuthErrorResponse) => this.errorMessage.set(error.message),
      });
  }
}
