import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';

import { AlbergueDto } from '../../core/models/albergue.model';
import { MascotaDto } from '../../core/models/mascota.model';
import { AuthErrorResponse } from '../../core/models/auth.model';
import { AlbergueService } from '../../core/services/albergue.service';
import { MascotaService } from '../../core/services/mascota.service';
import { mapMascotaToPetCard } from '../../core/utils/ui-card-mappers';
import { PetCardComponent } from '../../shared/components/pet-card/pet-card.component';

@Component({
  selector: 'app-shelter-pets',
  imports: [RouterLink, ButtonModule, PetCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="px-4 py-8 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-6xl space-y-6">
        <a [routerLink]="['/refugios', shelterId()]" class="inline-flex items-center gap-2 text-sm font-medium text-[var(--app-blue)] hover:underline">
          <i class="pi pi-arrow-left text-xs"></i>
          Volver al refugio
        </a>

        @if (successMessage()) {
          <div class="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {{ successMessage() }}
          </div>
        }

        <div>
          <p class="text-sm font-medium uppercase tracking-[0.16em] text-[var(--app-green)]">Catalogo del refugio</p>
          <h1 class="text-3xl font-semibold tracking-tight text-slate-900">
            {{ shelter()?.nombre || 'Mascotas del refugio' }}
          </h1>
        </div>

        @if (loading()) {
          <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">Cargando mascotas...</div>
        } @else if (errorMessage()) {
          <div class="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">{{ errorMessage() }}</div>
        } @else if (!pets().length) {
          <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">
            Este refugio aun no tiene mascotas publicadas.
          </div>
        } @else {
          <section class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            @for (pet of petCards(); track pet.id) {
              <app-pet-card
                [pet]="pet"
                [detailRoute]="['/mascotas', pet.id]"
                buttonLabel="Ver detalle"
              />
            }
          </section>
        }
      </div>
    </section>
  `,
})
export class ShelterPetsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly mascotaService = inject(MascotaService);
  private readonly albergueService = inject(AlbergueService);

  protected readonly shelterId = signal(Number(this.route.snapshot.paramMap.get('id')));
  protected readonly shelter = signal<AlbergueDto | null>(null);
  protected readonly pets = signal<MascotaDto[]>([]);
  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly successMessage = signal<string>(history.state?.message ?? '');
  protected readonly petCards = signal<ReturnType<typeof mapMascotaToPetCard>[]>([]);

  constructor() {
    this.loadData();
  }

  private loadData(): void {
    this.albergueService.getById(this.shelterId()).subscribe({
      next: (shelter) => this.shelter.set(shelter),
      error: () => void 0,
    });

    this.mascotaService.getByShelter(this.shelterId()).subscribe({
      next: (pets) => {
        this.pets.set(pets);
        this.petCards.set(pets.map(mapMascotaToPetCard));
        this.loading.set(false);
      },
      error: (error: AuthErrorResponse) => {
        this.errorMessage.set(error.message);
        this.loading.set(false);
      },
    });
  }
}
