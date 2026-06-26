import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { AlbergueDto } from '../../core/models/albergue.model';
import {
  CrearMascotaRequest,
  MascotaCreadaDto,
} from '../../core/models/mascota.model';
import { AuthErrorResponse } from '../../core/models/auth.model';
import { AlbergueService } from '../../core/services/albergue.service';
import { AuthService } from '../../core/services/auth.service';
import { MascotaService } from '../../core/services/mascota.service';
import { PetFormComponent } from './components/pet-form.component';

@Component({
  selector: 'app-pet-create',
  imports: [RouterLink, PetFormComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="px-4 py-8 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-5xl space-y-6">
        <a routerLink="/mi-albergue" class="inline-flex items-center gap-2 text-sm font-medium text-[var(--app-blue)] hover:underline">
          <i class="pi pi-arrow-left text-xs"></i>
          Volver a mi albergue
        </a>

        <div>
          <p class="text-sm font-medium uppercase tracking-[0.16em] text-[var(--app-green)]">Nueva publicacion</p>
          <h1 class="text-3xl font-semibold tracking-tight text-slate-900">Publicar mascota</h1>
        </div>

        @if (loading()) {
          <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">Cargando albergue...</div>
        } @else if (albergueId()) {
          <app-pet-form
            [albergueId]="albergueId()"
            [submitting]="saving()"
            [errorMessage]="errorMessage()"
            (formSubmitted)="save($event)"
          />
        } @else {
          <div class="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
            {{ errorMessage() || 'No se pudo resolver el albergue actual.' }}
          </div>
        }
      </div>
    </section>
  `,
})
export class PetCreateComponent {
  private readonly authService = inject(AuthService);
  private readonly albergueService = inject(AlbergueService);
  private readonly mascotaService = inject(MascotaService);
  private readonly router = inject(Router);

  protected readonly albergueId = signal<number | null>(null);
  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly errorMessage = signal('');

  constructor() {
    this.loadCurrentShelter();
  }

  protected save(payload: CrearMascotaRequest | object): void {
    this.errorMessage.set('');
    this.saving.set(true);

    this.mascotaService
      .create(payload as CrearMascotaRequest)
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: (response: MascotaCreadaDto) => {
          void this.router.navigate(['/refugios', response.albergueId, 'mascotas'], {
            state: { message: 'Mascota publicada correctamente.' },
          });
        },
        error: (error: AuthErrorResponse) => this.errorMessage.set(error.message),
      });
  }

  private loadCurrentShelter(): void {
    const userId = this.authService.getCurrentUser()?.id;

    if (!userId) {
      this.loading.set(false);
      this.errorMessage.set('No hay una sesion activa.');
      return;
    }

    this.albergueService
      .getByUserId(userId)
      .subscribe({
        next: (shelter: AlbergueDto) => {
          this.albergueId.set(shelter.id);
          this.loading.set(false);
        },
        error: (error: AuthErrorResponse) => {
          this.errorMessage.set(error.message);
          this.loading.set(false);
        },
      });
  }
}
