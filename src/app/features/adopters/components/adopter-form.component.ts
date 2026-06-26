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

import {
  ActualizarAdoptanteRequest,
  AdoptanteDto,
  AdoptanteGenero,
} from '../../../core/models/adoptante.model';
import { District, Province } from '../../../core/models/locations.models';
import { LocationsService } from '../../../core/services/locations.service';
import { ADOPTER_GENDER_OPTIONS } from '../../../core/utils/adopter-gender.util';
import {
  REGISTRATION_PATTERNS,
  allowedValuesValidator,
  exactPatternValidator,
} from '../../../core/validators/registration-validators';

@Component({
  selector: 'app-adopter-form',
  imports: [ReactiveFormsModule, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-6 rounded-2xl bg-white p-6 shadow-sm">
      <div class="grid gap-5 md:grid-cols-2">
        <label class="space-y-2">
          <span class="field-label">Nombres</span>
          <input formControlName="nombres" type="text" class="field" />
        </label>

        <label class="space-y-2">
          <span class="field-label">Apellidos</span>
          <input formControlName="apellidos" type="text" class="field" />
        </label>

        <label class="space-y-2">
          <span class="field-label">Genero</span>
          <select formControlName="genero" class="field">
            <option value="">Selecciona una opcion</option>
            @for (genderOption of genderOptions; track genderOption.value) {
              <option [value]="genderOption.value">{{ genderOption.label }}</option>
            }
          </select>
        </label>

        <label class="space-y-2">
          <span class="field-label">Celular</span>
          <input formControlName="celular" type="text" maxlength="9" class="field" />
        </label>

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
          <span class="field-label">Direccion</span>
          <input formControlName="direccion" type="text" class="field" />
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
          label="Guardar cambios"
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
export class AdopterFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly locationsService = inject(LocationsService);

  readonly profile = input<AdoptanteDto | null>(null);
  readonly submitting = input(false);
  readonly errorMessage = input('');
  readonly formSubmitted = output<ActualizarAdoptanteRequest>();

  protected readonly form = this.fb.nonNullable.group({
    nombres: ['', Validators.required],
    apellidos: ['', Validators.required],
    genero: [
      '' as '' | AdoptanteGenero,
      [Validators.required, allowedValuesValidator(['M', 'F', 'OTRO'], 'genderFormat')],
    ],
    celular: ['', [Validators.required, exactPatternValidator(REGISTRATION_PATTERNS.celular, 'cellphoneFormat')]],
    departamentoId: ['', Validators.required],
    provinciaId: ['', Validators.required],
    distritoId: ['', Validators.required],
    direccion: ['', Validators.required],
  });

  protected readonly genderOptions = ADOPTER_GENDER_OPTIONS;
  protected readonly departments = this.locationsService.getDepartments();
  protected readonly provinces = signal<Province[]>([]);
  protected readonly districts = signal<District[]>([]);

  constructor() {
    effect(() => {
      const profile = this.profile();

      if (!profile) {
        return;
      }

      const department = this.locationsService.findDepartmentByName(profile.departamento);
      const province = department
        ? this.locationsService.findProvinceByName(department.id, profile.provincia)
        : undefined;
      const district = province
        ? this.locationsService.findDistrictByName(province.id, profile.distrito)
        : undefined;

      this.form.patchValue({
        nombres: profile.nombres,
        apellidos: profile.apellidos,
        genero: profile.genero,
        celular: profile.celular,
        departamentoId: department?.id ?? '',
        provinciaId: province?.id ?? '',
        distritoId: district?.id ?? '',
        direccion: profile.direccion,
      }, { emitEvent: false });

      this.syncLocationOptions();
    });

    this.form.controls.departamentoId.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((departmentId) => {
        this.provinces.set(this.locationsService.getProvinces(departmentId));
        this.districts.set([]);
        this.form.controls.provinciaId.setValue('');
        this.form.controls.distritoId.setValue('');
      });

    this.form.controls.provinciaId.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((provinceId) => {
        this.districts.set(this.locationsService.getDistricts(provinceId));
        this.form.controls.distritoId.setValue('');
      });
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const department = this.locationsService.findDepartmentById(raw.departamentoId);
    const province = this.locationsService.findProvinceById(raw.provinciaId);
    const district = this.locationsService.findDistrictById(raw.distritoId);

    this.formSubmitted.emit({
      nombres: raw.nombres.trim(),
      apellidos: raw.apellidos.trim(),
      genero: raw.genero as AdoptanteGenero,
      celular: raw.celular.trim(),
      departamento: department?.name ?? '',
      provincia: province?.name ?? '',
      distrito: district?.name ?? '',
      direccion: raw.direccion.trim(),
    });
  }

  private syncLocationOptions(): void {
    this.provinces.set(this.locationsService.getProvinces(this.form.controls.departamentoId.value));
    this.districts.set(this.locationsService.getDistricts(this.form.controls.provinciaId.value));
  }
}
