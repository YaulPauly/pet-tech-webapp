import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

import { AuthErrorResponse } from '../../core/models/auth.model';
import { Pet } from '../../core/models/pet.model';
import { Shelter } from '../../core/models/shelter.model';
import { AlbergueService } from '../../core/services/albergue.service';
import { MascotaService } from '../../core/services/mascota.service';
import {
  mapAlbergueToShelterCard,
  mapMascotaToPetCard,
} from '../../core/utils/ui-card-mappers';
import { FilterChipsComponent } from '../../shared/components/filter-chips/filter-chips.component';
import { PetCardComponent } from '../../shared/components/pet-card/pet-card.component';
import { SearchBarComponent } from '../../shared/components/search-bar/search-bar.component';

@Component({
  selector: 'app-home',
  imports: [
    SearchBarComponent,
    FilterChipsComponent,
    PetCardComponent,
    RouterLink,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="px-4 py-8 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-6xl space-y-8">
        <section class="bg-gradient-to-br from-[#0F172A] to-[#1E3A4C] px-6 py-16 text-white sm:px-10">
          <div class="mx-auto max-w-3xl text-center">
            <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">
              ¿A quién quieres conocer hoy?
            </h1>

            <div class="mt-8">
              <app-search-bar
                theme="hero"
                [query]="searchQuery()"
                placeholder="Busca por raza, tamaño o personalidad..."
                buttonLabel="Buscar"
                (queryChange)="searchQuery.set($event)"
                (search)="searchQuery.set($event)"
              />
            </div>

            <div class="mt-5 flex justify-center">
              <app-filter-chips
                theme="hero"
                [options]="petFilters"
                [selected]="selectedPetType()"
                (selectedChange)="selectedPetType.set($event)"
              />
            </div>
          </div>
        </section>

        <section class="space-y-5">
          <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 class="text-[1.65rem] font-semibold tracking-tight text-slate-900">Mascotas para ti</h2>
              <p class="text-sm text-slate-500">Basado en tus preferencias y ubicacion</p>
            </div>
            <button
              routerLink="/mascotas"
              class="text-sm font-medium text-[var(--app-blue)] transition hover:text-slate-900"
            >
              Ver todas →
            </button>
          </div>

          @if (petsLoading()) {
            <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">
              Cargando mascotas...
            </div>
          } @else if (petsErrorMessage()) {
            <div class="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
              {{ petsErrorMessage() }}
            </div>
          } @else if (filteredPets().length) {
            <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              @for (pet of filteredPets(); track pet.id) {
                <app-pet-card [pet]="pet" [detailRoute]="['/mascotas', pet.id]" buttonLabel="Ver detalle" />
              }
            </div>
          } @else {
            <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">
              No encontramos mascotas con esos filtros.
            </div>
          }
        </section>

        <section class="space-y-5">
          <div>
            <h2 class="text-[1.65rem] font-semibold tracking-tight text-slate-900">Refugios destacados</h2>
          </div>

          @if (sheltersLoading()) {
            <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">
              Cargando refugios...
            </div>
          } @else if (sheltersErrorMessage()) {
            <div class="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
              {{ sheltersErrorMessage() }}
            </div>
          } @else if (featuredShelters().length) {
            <div class="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
              @for (shelter of featuredShelters(); track shelter.id) {
                <article class="text-center">
                  <div class="mx-auto flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-slate-200 bg-white p-1 shadow-sm">
                    <a [routerLink]="['/refugios', shelter.id]" class="block h-full w-full">
                      <img
                        [src]="shelter.imageUrl"
                        [alt]="shelter.name"
                        class="h-full w-full rounded-full object-cover"
                      />
                    </a>
                  </div>
                  <p class="mt-3 text-xs font-semibold text-slate-900">{{ shelter.name }}</p>
                  <p class="text-xs text-slate-500">{{ shelter.city }}</p>
                </article>
              }
            </div>
          } @else {
            <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">
              No hay refugios disponibles por el momento.
            </div>
          }
        </section>
      </div>
    </section>
  `,
})
export class HomeComponent {
  private readonly mascotaService = inject(MascotaService);
  private readonly albergueService = inject(AlbergueService);

  protected readonly petFilters = ['Perros', 'Gatos', 'Otros'];
  protected readonly searchQuery = signal('');
  protected readonly selectedPetType = signal('Gatos');
  protected readonly pets = signal<Pet[]>([]);
  protected readonly shelters = signal<Shelter[]>([]);
  protected readonly petsLoading = signal(true);
  protected readonly sheltersLoading = signal(true);
  protected readonly petsErrorMessage = signal('');
  protected readonly sheltersErrorMessage = signal('');
  protected readonly featuredShelters = computed(() => this.shelters().slice(0, 5));
  protected readonly filteredPets = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const selectedType = this.selectedPetType();

    return this.pets()
      .filter((pet) => {
        const matchesType =
          (selectedType === 'Perros' && pet.type === 'Perro') ||
          (selectedType === 'Gatos' && pet.type === 'Gato') ||
          (selectedType === 'Otros' && !['Perro', 'Gato'].includes(pet.type));

        const searchableText =
          `${pet.name} ${pet.city} ${pet.breed} ${pet.size} ${pet.description} ${pet.tags.join(' ')}`.toLowerCase();
        const matchesQuery = !query || searchableText.includes(query);

        return matchesType && matchesQuery;
      })
      .slice(0, 4);
  });

  constructor() {
    this.loadPets();
    this.loadShelters();
  }

  private loadPets(): void {
    this.petsLoading.set(true);
    this.petsErrorMessage.set('');

    this.mascotaService
      .list()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (pets) => {
          this.pets.set(pets.map(mapMascotaToPetCard));
          this.petsLoading.set(false);
        },
        error: (error: AuthErrorResponse) => {
          this.petsErrorMessage.set(error.message);
          this.petsLoading.set(false);
        },
      });
  }

  private loadShelters(): void {
    this.sheltersLoading.set(true);
    this.sheltersErrorMessage.set('');

    this.albergueService
      .list()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (shelters) => {
          this.shelters.set(shelters.map((shelter) => mapAlbergueToShelterCard(shelter, 0)));
          this.sheltersLoading.set(false);
        },
        error: (error: AuthErrorResponse) => {
          this.sheltersErrorMessage.set(error.message);
          this.sheltersLoading.set(false);
        },
      });
  }
}
