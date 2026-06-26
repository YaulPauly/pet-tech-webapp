import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';

import { AlbergueDto } from '../../core/models/albergue.model';
import { AuthErrorResponse } from '../../core/models/auth.model';
import { MascotaDto } from '../../core/models/mascota.model';
import { AlbergueService } from '../../core/services/albergue.service';
import { MascotaService } from '../../core/services/mascota.service';
import { mapAlbergueToShelterCard } from '../../core/utils/ui-card-mappers';
import { ShelterCardComponent } from '../../shared/components/shelter-card/shelter-card.component';

@Component({
  selector: 'app-shelters',
  imports: [
    FormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    ShelterCardComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host ::ng-deep .shelter-search {
      background: #ffffff !important;
      color: #0f172a !important;
      border: 1px solid #e2e8f0 !important;
      box-shadow: none !important;
    }

    :host ::ng-deep .shelter-search::placeholder {
      color: #64748b !important;
    }

    :host ::ng-deep .shelter-select {
      width: 100%;
    }

    :host ::ng-deep .shelter-select .p-select-label,
    :host ::ng-deep .shelter-select .p-select-dropdown,
    :host ::ng-deep .shelter-select.p-select {
      background: #ffffff !important;
      color: #0f172a !important;
    }

    :host ::ng-deep .shelter-select.p-select {
      border: 1px solid #e2e8f0 !important;
      border-radius: 0.75rem !important;
      min-height: 48px;
      box-shadow: none !important;
    }
  `],
  template: `
    <section class="px-4 py-8 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-6xl space-y-8">
        <section class="bg-gradient-to-br from-[#0F172A] to-[#1E3A4C] px-6 py-10 text-center text-white sm:px-10">
          <div class="mx-auto max-w-3xl">
            <h1 class="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Refugios que transforman vidas
            </h1>
            <p class="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Conoce a las organizaciones que cuidan de nuestros amigos antes de que lleguen a su hogar definitivo.
            </p>
          </div>
        </section>

        <section class="rounded-xl bg-white p-4 shadow-sm sm:p-5">
          <div class="grid gap-3 md:grid-cols-[1.3fr_1fr_1fr_auto]">
            <label class="relative">
              <input
                pInputText
                [ngModel]="searchQuery()"
                (ngModelChange)="searchQuery.set($event)"
                placeholder="Buscar por nombre..."
                class="shelter-search w-full rounded-lg bg-white py-3 pl-5 pr-4 text-sm text-slate-900"
              />
            </label>

            <p-select
              [options]="departmentOptions()"
              [ngModel]="selectedDepartment()"
              (ngModelChange)="onDepartmentChange($event)"
              placeholder="Departamento"
              styleClass="shelter-select"
            />

            <p-select
              [options]="provinceOptions()"
              [ngModel]="selectedProvince()"
              (ngModelChange)="selectedProvince.set($event)"
              placeholder="Provincia"
              styleClass="shelter-select"
            />

            <p-button
              icon="pi pi-sliders-h"
              ariaLabel="Filtrar refugios"
              styleClass="h-full rounded-full !border-[var(--app-green)] !bg-[var(--app-green)]"
            />
          </div>
        </section>

        @if (loading()) {
          <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">
            Cargando refugios...
          </div>
        } @else if (errorMessage()) {
          <div class="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
            {{ errorMessage() }}
          </div>
        } @else if (!filteredShelters().length) {
          <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">
            No encontramos refugios con esos filtros.
          </div>
        } @else {
          <section class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            @for (shelter of filteredShelters(); track shelter.id) {
              <app-shelter-card
                [shelter]="shelter"
                [detailRoute]="['/refugios', shelter.id]"
              />
            }
          </section>
        }
      </div>
    </section>
  `,
})
export class SheltersComponent {
  private readonly albergueService = inject(AlbergueService);
  private readonly mascotaService = inject(MascotaService);

  protected readonly shelters = signal<ReturnType<typeof mapAlbergueToShelterCard>[]>([]);
  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly searchQuery = signal('');
  protected readonly selectedDepartment = signal('Todos');
  protected readonly selectedProvince = signal('Todos');
  protected readonly departmentOptions = computed(() =>
    ['Todos', ...new Set(this.shelters().map((item) => item.department))].map((option) => ({
      label: option,
      value: option,
    })),
  );
  protected readonly provinceOptions = computed(() => {
    const department = this.selectedDepartment();
    const provinces = this.shelters()
      .filter((item) => department === 'Todos' || item.department === department)
      .map((item) => item.city);

    return ['Todos', ...new Set(provinces)].map((option) => ({
      label: option,
      value: option,
    }));
  });
  protected readonly filteredShelters = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const department = this.selectedDepartment();
    const province = this.selectedProvince();

    return this.shelters().filter((shelter) => {
      const matchesDepartment = department === 'Todos' || shelter.department === department;
      const matchesProvince = province === 'Todos' || shelter.city === province;
      const searchableText =
        `${shelter.name} ${shelter.city} ${shelter.department} ${shelter.district} ${shelter.description}`.toLowerCase();
      const matchesQuery = !query || searchableText.includes(query);

      return matchesDepartment && matchesProvince && matchesQuery;
    });
  });

  constructor() {
    this.loadShelters();
  }

  protected onDepartmentChange(value: string): void {
    this.selectedDepartment.set(value);
    this.selectedProvince.set('Todos');
  }

  private loadShelters(): void {
    this.loading.set(true);

    this.albergueService
      .list()
      .pipe(
        switchMap((albergues: AlbergueDto[]) => {
          if (!albergues.length) {
            return of([]);
          }

          return forkJoin(
            albergues.map((albergue) =>
              this.mascotaService.getByShelter(albergue.id).pipe(
                map((pets: MascotaDto[]) => ({
                  albergue,
                  petsAvailable: pets.filter((pet) => pet.estado === 'DISPONIBLE').length,
                })),
                catchError(() =>
                  of({
                    albergue,
                    petsAvailable: 0,
                  }),
                ),
              ),
            ),
          );
        }),
      )
      .subscribe({
        next: (items) => {
          this.shelters.set(
            items.map((item) => mapAlbergueToShelterCard(item.albergue, item.petsAvailable)),
          );
          this.loading.set(false);
        },
        error: (error: AuthErrorResponse) => {
          this.errorMessage.set(error.message);
          this.loading.set(false);
        },
      });
  }
}
