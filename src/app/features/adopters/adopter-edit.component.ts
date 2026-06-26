import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs/operators';

import {
  ActualizarAdoptanteRequest,
  AdoptanteDto,
} from '../../core/models/adoptante.model';
import { AuthErrorResponse } from '../../core/models/auth.model';
import { AdoptanteService } from '../../core/services/adoptante.service';
import { AuthService } from '../../core/services/auth.service';
import { AdopterFormComponent } from './components/adopter-form.component';

@Component({
  selector: 'app-adopter-edit',
  imports: [RouterLink, AdopterFormComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="px-4 py-8 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-5xl space-y-6">
        <a routerLink="/mi-adoptante" class="inline-flex items-center gap-2 text-sm font-medium text-[var(--app-blue)] hover:underline">
          <i class="pi pi-arrow-left text-xs"></i>
          Volver a mi perfil
        </a>

        <div>
          <p class="text-sm font-medium uppercase tracking-[0.16em] text-[var(--app-green)]">Editar perfil</p>
          <h1 class="text-3xl font-semibold tracking-tight text-slate-900">Actualiza tu informacion</h1>
        </div>

        @if (loading()) {
          <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">
            Cargando tu informacion...
          </div>
        } @else if (profile()) {
          <app-adopter-form
            [profile]="profile()"
            [submitting]="saving()"
            [errorMessage]="errorMessage()"
            (formSubmitted)="save($event)"
          />
        } @else {
          <div class="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
            {{ errorMessage() || 'No se pudo cargar el perfil para edicion.' }}
          </div>
        }
      </div>
    </section>
  `,
})
export class AdopterEditComponent {
  private readonly adoptanteService = inject(AdoptanteService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly profile = signal<AdoptanteDto | null>(null);
  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly errorMessage = signal('');

  constructor() {
    this.loadProfile();
  }

  protected save(payload: ActualizarAdoptanteRequest): void {
    const profile = this.profile();

    if (!profile) {
      return;
    }

    this.errorMessage.set('');
    this.saving.set(true);

    this.adoptanteService
      .update(profile.id, payload)
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => {
          void this.router.navigate(['/mi-adoptante'], {
            state: { message: 'Perfil actualizado correctamente.' },
          });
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
