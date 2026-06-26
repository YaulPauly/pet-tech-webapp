import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { ButtonModule } from 'primeng/button';

import {
  ActualizarMascotaRequest,
  MascotaDto,
} from '../../core/models/mascota.model';
import { AuthErrorResponse } from '../../core/models/auth.model';
import { MascotaService } from '../../core/services/mascota.service';
import { PetFormComponent } from './components/pet-form.component';

@Component({
  selector: 'app-pet-edit',
  imports: [RouterLink, ButtonModule, PetFormComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="px-4 py-8 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-5xl space-y-6">
        <a [routerLink]="['/mascotas', petId()]" class="inline-flex items-center gap-2 text-sm font-medium text-[var(--app-blue)] hover:underline">
          <i class="pi pi-arrow-left text-xs"></i>
          Volver al detalle
        </a>

        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p class="text-sm font-medium uppercase tracking-[0.16em] text-[var(--app-green)]">Editar mascota</p>
            <h1 class="text-3xl font-semibold tracking-tight text-slate-900">Actualiza la publicacion</h1>
          </div>
          <p-button
            label="Eliminar mascota"
            severity="danger"
            [outlined]="true"
            [loading]="deleting()"
            (onClick)="deletePet()"
            styleClass="rounded-full"
          />
        </div>

        @if (loading()) {
          <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">Cargando mascota...</div>
        } @else if (pet()) {
          <app-pet-form
            [pet]="pet()"
            [submitting]="saving()"
            [errorMessage]="errorMessage()"
            (formSubmitted)="save($event)"
          />
        } @else {
          <div class="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
            {{ errorMessage() || 'No se pudo cargar la mascota.' }}
          </div>
        }
      </div>
    </section>
  `,
})
export class PetEditComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly mascotaService = inject(MascotaService);

  protected readonly petId = signal(Number(this.route.snapshot.paramMap.get('id')));
  protected readonly pet = signal<MascotaDto | null>(null);
  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly deleting = signal(false);
  protected readonly errorMessage = signal('');

  constructor() {
    this.loadPet();
  }

  protected save(payload: ActualizarMascotaRequest | object): void {
    this.errorMessage.set('');
    this.saving.set(true);

    this.mascotaService
      .update(this.petId(), payload as ActualizarMascotaRequest)
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => void this.router.navigate(['/mascotas', this.petId()], {
          state: { message: 'Mascota actualizada correctamente.' },
        }),
        error: (error: AuthErrorResponse) => this.errorMessage.set(error.message),
      });
  }

  protected deletePet(): void {
    const pet = this.pet();

    if (!pet || !window.confirm('Se eliminara esta mascota del catalogo. ¿Deseas continuar?')) {
      return;
    }

    this.deleting.set(true);
    this.mascotaService
      .delete(pet.id)
      .pipe(finalize(() => this.deleting.set(false)))
      .subscribe({
        next: () => void this.router.navigate(['/refugios', pet.albergueId, 'mascotas'], {
          state: { message: 'Mascota eliminada correctamente.' },
        }),
        error: (error: AuthErrorResponse) => this.errorMessage.set(error.message),
      });
  }

  private loadPet(): void {
    this.mascotaService.getById(this.petId()).subscribe({
      next: (pet) => {
        this.pet.set(pet);
        this.loading.set(false);
      },
      error: (error: AuthErrorResponse) => {
        this.errorMessage.set(error.message);
        this.loading.set(false);
      },
    });
  }
}
