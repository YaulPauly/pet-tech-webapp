import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';

import { MascotaDto, MascotaEspecie, MascotaQueryParams, MascotaTamano } from '../../core/models/mascota.model';
import { AuthErrorResponse } from '../../core/models/auth.model';
import { LocationsService } from '../../core/services/locations.service';
import { MascotaService } from '../../core/services/mascota.service';
import { mapMascotaToPetCard } from '../../core/utils/ui-card-mappers';
import { PetCardComponent } from '../../shared/components/pet-card/pet-card.component';

@Component({
  selector: 'app-pets-catalog',
  imports: [ButtonModule, PetCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="px-4 py-8 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-6xl space-y-8">
        <section class="rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#1E3A4C] px-6 py-12 text-white">
          <h1 class="text-4xl font-semibold tracking-tight">Mascotas en adopcion</h1>
          <p class="mt-3 max-w-3xl text-base text-slate-300">
            Explora el catalogo publico y filtra por especie, tamano, edad y ubicacion.
          </p>
        </section>

        <section class="rounded-2xl bg-white p-5 shadow-sm">
          <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <label class="space-y-2">
              <span class="field-label">Especie</span>
              <select class="field" [value]="selectedSpecies()" (change)="selectedSpecies.set($any($event.target).value)">
                <option value="">Todas</option>
                <option value="PERRO">PERRO</option>
                <option value="GATO">GATO</option>
                <option value="OTRO">OTRO</option>
              </select>
            </label>
            <label class="space-y-2">
              <span class="field-label">Tamano</span>
              <select class="field" [value]="selectedSize()" (change)="selectedSize.set($any($event.target).value)">
                <option value="">Todos</option>
                <option value="PEQUENO">PEQUENO</option>
                <option value="MEDIANO">MEDIANO</option>
                <option value="GRANDE">GRANDE</option>
              </select>
            </label>
            <label class="space-y-2">
              <span class="field-label">Edad minima</span>
              <input class="field" type="number" min="0" max="30" [value]="ageMin()" (input)="ageMin.set(toNumber($any($event.target).value))" />
            </label>
            <label class="space-y-2">
              <span class="field-label">Edad maxima</span>
              <input class="field" type="number" min="0" max="30" [value]="ageMax()" (input)="ageMax.set(toNumber($any($event.target).value))" />
            </label>
            <label class="space-y-2">
              <span class="field-label">Departamento</span>
              <select class="field" [value]="departmentId()" (change)="onDepartmentChange($any($event.target).value)">
                <option value="">Todos</option>
                @for (department of departments(); track department.id) {
                  <option [value]="department.id">{{ department.name }}</option>
                }
              </select>
            </label>
            <label class="space-y-2">
              <span class="field-label">Provincia</span>
              <select class="field" [value]="provinceId()" (change)="onProvinceChange($any($event.target).value)">
                <option value="">Todas</option>
                @for (province of provinces(); track province.id) {
                  <option [value]="province.id">{{ province.name }}</option>
                }
              </select>
            </label>
            <label class="space-y-2">
              <span class="field-label">Distrito</span>
              <select class="field" [value]="districtId()" (change)="districtId.set($any($event.target).value)">
                <option value="">Todos</option>
                @for (district of districts(); track district.id) {
                  <option [value]="district.id">{{ district.name }}</option>
                }
              </select>
            </label>
            <div class="flex items-end">
              <p-button
                label="Aplicar filtros"
                icon="pi pi-filter"
                (onClick)="loadPets()"
                styleClass="w-full rounded-full !border-[var(--app-green)] !bg-[var(--app-green)]"
              />
            </div>
          </div>
        </section>

        @if (loading()) {
          <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">
            Cargando mascotas...
          </div>
        } @else if (errorMessage()) {
          <div class="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
            {{ errorMessage() }}
          </div>
        } @else if (!pets().length) {
          <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">
            No encontramos mascotas con esos filtros.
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
  styles: [`
    .field-label {
      display: block;
      font-size: 0.875rem;
      font-weight: 500;
      color: #334155;
    }

    .field {
      width: 100%;
      border-radius: 0.9rem;
      border: 1px solid #dbe2ea;
      background: #fff;
      padding: 0.9rem 1rem;
      color: #0f172a;
      outline: none;
    }
  `],
})
export class PetsCatalogComponent {
  private readonly mascotaService = inject(MascotaService);
  private readonly locationsService = inject(LocationsService);

  protected readonly pets = signal<MascotaDto[]>([]);
  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly selectedSpecies = signal('');
  protected readonly selectedSize = signal('');
  protected readonly ageMin = signal<string>('');
  protected readonly ageMax = signal<string>('');
  protected readonly departmentId = signal('');
  protected readonly provinceId = signal('');
  protected readonly districtId = signal('');
  protected readonly departments = computed(() => this.locationsService.getDepartments());
  protected readonly provinces = computed(() =>
    this.locationsService.getProvinces(this.departmentId()),
  );
  protected readonly districts = computed(() =>
    this.locationsService.getDistricts(this.provinceId()),
  );
  protected readonly petCards = computed(() => this.pets().map(mapMascotaToPetCard));

  constructor() {
    this.loadPets();
  }

  protected onDepartmentChange(value: string): void {
    this.departmentId.set(value);
    this.provinceId.set('');
    this.districtId.set('');
  }

  protected onProvinceChange(value: string): void {
    this.provinceId.set(value);
    this.districtId.set('');
  }

  protected toNumber(value: string): string {
    return value;
  }

  protected loadPets(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.mascotaService
      .list(this.buildFilters())
      .subscribe({
        next: (pets) => {
          this.pets.set(pets);
          this.loading.set(false);
        },
        error: (error: AuthErrorResponse) => {
          this.errorMessage.set(error.message);
          this.loading.set(false);
        },
      });
  }

  private buildFilters(): MascotaQueryParams {
    const department = this.locationsService.findDepartmentById(this.departmentId());
    const province = this.locationsService.findProvinceById(this.provinceId());
    const district = this.locationsService.findDistrictById(this.districtId());

    return {
      especie: (this.selectedSpecies() || undefined) as MascotaEspecie | undefined,
      tamano: (this.selectedSize() || undefined) as MascotaTamano | undefined,
      edadMin: this.ageMin() ? Number(this.ageMin()) : undefined,
      edadMax: this.ageMax() ? Number(this.ageMax()) : undefined,
      departamento: department?.name,
      provincia: province?.name,
      distrito: district?.name,
    };
  }
}
