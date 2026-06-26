import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';

import { District, Province } from '../../../core/models/locations.models';
import { LocationsService } from '../../../core/services/locations.service';
import {
  ActualizarMascotaRequest,
  CrearMascotaRequest,
  MascotaDto,
  MascotaEspecie,
  MascotaEstado,
  MascotaSexo,
  MascotaTamano,
} from '../../../core/models/mascota.model';
import {
  allowedValuesValidator,
} from '../../../core/validators/registration-validators';

@Component({
  selector: 'app-pet-form',
  imports: [ReactiveFormsModule, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-6 rounded-2xl bg-white p-6 shadow-sm">
      <div class="grid gap-5 md:grid-cols-2">
        <label class="space-y-2">
          <span class="field-label">Nombre</span>
          <input formControlName="nombre" type="text" class="field" />
        </label>
        <label class="space-y-2">
          <span class="field-label">Especie</span>
          <select formControlName="especie" class="field">
            <option value="">Selecciona una opcion</option>
            <option value="PERRO">PERRO</option>
            <option value="GATO">GATO</option>
            <option value="OTRO">OTRO</option>
          </select>
        </label>
        <label class="space-y-2">
          <span class="field-label">Raza</span>
          <input formControlName="raza" type="text" class="field" />
        </label>
        <label class="space-y-2">
          <span class="field-label">Edad en años</span>
          <input formControlName="edadAnios" type="number" min="0" max="30" class="field" />
        </label>
        <label class="space-y-2">
          <span class="field-label">Sexo</span>
          <select formControlName="sexo" class="field">
            <option value="">Selecciona una opcion</option>
            <option value="MACHO">MACHO</option>
            <option value="HEMBRA">HEMBRA</option>
          </select>
        </label>
        <label class="space-y-2">
          <span class="field-label">Tamaño</span>
          <select formControlName="tamano" class="field">
            <option value="">Selecciona una opcion</option>
            <option value="PEQUENO">PEQUENO</option>
            <option value="MEDIANO">MEDIANO</option>
            <option value="GRANDE">GRANDE</option>
          </select>
        </label>
        @if (isEditMode()) {
          <label class="space-y-2">
            <span class="field-label">Estado</span>
            <select formControlName="estado" class="field">
              <option value="DISPONIBLE">DISPONIBLE</option>
              <option value="RESERVADA">RESERVADA</option>
              <option value="ADOPTADA">ADOPTADA</option>
            </select>
          </label>
        }
        <label class="space-y-2">
          <span class="field-label">Departamento</span>
          <select formControlName="departamentoId" class="field">
            <option value="">Selecciona un departamento</option>
            @for (department of departments; track department.id) {
              <option [value]="department.id">{{ department.name }}</option>
            }
          </select>
        </label>
        <label class="space-y-2">
          <span class="field-label">Provincia</span>
          <select formControlName="provinciaId" class="field">
            <option value="">Selecciona una provincia</option>
            @for (province of provinces(); track province.id) {
              <option [value]="province.id">{{ province.name }}</option>
            }
          </select>
        </label>
        <label class="space-y-2">
          <span class="field-label">Distrito</span>
          <select formControlName="distritoId" class="field">
            <option value="">Selecciona un distrito</option>
            @for (district of districts(); track district.id) {
              <option [value]="district.id">{{ district.name }}</option>
            }
          </select>
        </label>
        <label class="space-y-2 md:col-span-2">
          <span class="field-label">Descripcion</span>
          <textarea formControlName="descripcion" rows="4" class="field resize-none"></textarea>
        </label>
        <label class="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <input formControlName="vacunado" type="checkbox" class="h-4 w-4 rounded border-slate-300" />
          Vacunado
        </label>
        <label class="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <input formControlName="esterilizado" type="checkbox" class="h-4 w-4 rounded border-slate-300" />
          Esterilizado
        </label>
        <label class="space-y-2 md:col-span-2">
          <span class="field-label">Fotos (una URL por linea)</span>
          <textarea formControlName="fotoUrlsText" rows="5" class="field resize-none"></textarea>
        </label>
      </div>

      @if (errorMessage()) {
        <div class="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {{ errorMessage() }}
        </div>
      }

      <div class="flex justify-end">
        <p-button
          type="submit"
          [label]="isEditMode() ? 'Guardar cambios' : 'Publicar mascota'"
          [loading]="submitting()"
          styleClass="rounded-full !border-[var(--app-green)] !bg-[var(--app-green)]"
        />
      </div>
    </form>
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

    .field:focus {
      border-color: #10b981;
      box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.12);
    }
  `],
})
export class PetFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly locationsService = inject(LocationsService);

  readonly pet = input<MascotaDto | null>(null);
  readonly albergueId = input<number | null>(null);
  readonly submitting = input(false);
  readonly errorMessage = input('');
  readonly formSubmitted = output<CrearMascotaRequest | ActualizarMascotaRequest>();

  protected readonly form = this.fb.group({
    nombre: ['', Validators.required],
    especie: ['', [Validators.required, allowedValuesValidator(['PERRO', 'GATO', 'OTRO'], 'speciesFormat')]],
    raza: ['', Validators.required],
    edadAnios: [0, [Validators.required, Validators.min(0), Validators.max(30)]],
    sexo: ['', [Validators.required, allowedValuesValidator(['MACHO', 'HEMBRA'], 'sexFormat')]],
    tamano: ['', [Validators.required, allowedValuesValidator(['PEQUENO', 'MEDIANO', 'GRANDE'], 'sizeFormat')]],
    estado: ['DISPONIBLE'],
    departamentoId: ['', Validators.required],
    provinciaId: ['', Validators.required],
    distritoId: ['', Validators.required],
    descripcion: ['', Validators.required],
    vacunado: [false],
    esterilizado: [false],
    fotoUrlsText: [''],
  });

  protected readonly departments = this.locationsService.getDepartments();
  protected readonly provinces = signal<Province[]>([]);
  protected readonly districts = signal<District[]>([]);

  constructor() {
    effect(() => {
      const pet = this.pet();

      if (!pet) {
        return;
      }

      const department = this.locationsService.findDepartmentByName(pet.departamento);
      const province = department
        ? this.locationsService.findProvinceByName(department.id, pet.provincia)
        : undefined;
      const district = province
        ? this.locationsService.findDistrictByName(province.id, pet.distrito)
        : undefined;

      this.form.patchValue({
        nombre: pet.nombre,
        especie: pet.especie,
        raza: pet.raza,
        edadAnios: pet.edadAnios,
        sexo: pet.sexo,
        tamano: pet.tamano,
        estado: pet.estado,
        departamentoId: department?.id ?? '',
        provinciaId: province?.id ?? '',
        distritoId: district?.id ?? '',
        descripcion: pet.descripcion,
        vacunado: pet.vacunado,
        esterilizado: pet.esterilizado,
        fotoUrlsText: pet.fotoUrls.join('\n'),
      }, { emitEvent: false });

      this.syncLocationOptions();
    });

    this.form.controls.departamentoId.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((departmentId) => {
        this.provinces.set(this.locationsService.getProvinces(departmentId ?? ''));
        this.districts.set([]);
        this.form.controls.provinciaId.setValue('');
        this.form.controls.distritoId.setValue('');
      });

    this.form.controls.provinciaId.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((provinceId) => {
        this.districts.set(this.locationsService.getDistricts(provinceId ?? ''));
        this.form.controls.distritoId.setValue('');
      });
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const department = this.locationsService.findDepartmentById(raw.departamentoId ?? '');
    const province = this.locationsService.findProvinceById(raw.provinciaId ?? '');
    const district = this.locationsService.findDistrictById(raw.distritoId ?? '');
    const basePayload = {
      nombre: (raw.nombre ?? '').trim(),
      especie: raw.especie as MascotaEspecie,
      raza: (raw.raza ?? '').trim(),
      edadAnios: Number(raw.edadAnios),
      sexo: raw.sexo as MascotaSexo,
      tamano: raw.tamano as MascotaTamano,
      descripcion: (raw.descripcion ?? '').trim(),
      departamento: department?.name ?? '',
      provincia: province?.name ?? '',
      distrito: district?.name ?? '',
      vacunado: !!raw.vacunado,
      esterilizado: !!raw.esterilizado,
      fotoUrls: splitUrls(raw.fotoUrlsText ?? ''),
    };

    if (this.pet()) {
      this.formSubmitted.emit({
        ...basePayload,
        estado: raw.estado as MascotaEstado,
      });
      return;
    }

    this.formSubmitted.emit({
      ...basePayload,
      albergueId: this.albergueId() ?? 0,
    });
  }

  protected isEditMode(): boolean {
    return !!this.pet();
  }

  private syncLocationOptions(): void {
    this.provinces.set(this.locationsService.getProvinces(this.form.controls.departamentoId.value ?? ''));
    this.districts.set(this.locationsService.getDistricts(this.form.controls.provinciaId.value ?? ''));
  }
}

function splitUrls(value: string): string[] {
  return value
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
}
