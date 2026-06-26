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
  ActualizarAlbergueRequest,
  AlbergueDto,
} from '../../../core/models/albergue.model';
import { District, Province } from '../../../core/models/locations.models';
import { LocationsService } from '../../../core/services/locations.service';
import {
  REGISTRATION_PATTERNS,
  exactPatternValidator,
  optionalExactPatternValidator,
  optionalUrlValidator,
  yearRangeValidator,
} from '../../../core/validators/registration-validators';

@Component({
  selector: 'app-shelter-form',
  imports: [ReactiveFormsModule, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-6 rounded-2xl bg-white p-6 shadow-sm">
      <div class="grid gap-5 md:grid-cols-2">
        <label class="space-y-2 md:col-span-2">
          <span class="field-label">Logo URL</span>
          <input formControlName="logoUrl" type="url" class="field" />
        </label>
        <label class="space-y-2">
          <span class="field-label">Nombre</span>
          <input formControlName="nombre" type="text" class="field" />
        </label>
        <label class="space-y-2">
          <span class="field-label">Año de fundacion</span>
          <input formControlName="anioFundacion" type="number" min="1900" max="2026" class="field" />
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
        <label class="space-y-2">
          <span class="field-label">Celular</span>
          <input formControlName="celular" type="text" maxlength="9" class="field" />
        </label>
        <label class="space-y-2 md:col-span-2">
          <span class="field-label">Direccion</span>
          <input formControlName="direccion" type="text" class="field" />
        </label>
        <label class="space-y-2">
          <span class="field-label">Telefono fijo</span>
          <input formControlName="telefonoFijo" type="text" maxlength="9" class="field" />
        </label>
        <label class="space-y-2">
          <span class="field-label">Email de contacto</span>
          <input formControlName="emailContacto" type="email" class="field" />
        </label>
        <label class="space-y-2 md:col-span-2">
          <span class="field-label">Descripcion</span>
          <textarea formControlName="descripcion" rows="4" class="field resize-none"></textarea>
        </label>
        <label class="space-y-2">
          <span class="field-label">Sitio web</span>
          <input formControlName="sitioWeb" type="url" class="field" />
        </label>
        <label class="space-y-2">
          <span class="field-label">Responsable nombres</span>
          <input formControlName="responsableNombres" type="text" class="field" />
        </label>
        <label class="space-y-2">
          <span class="field-label">Responsable apellidos</span>
          <input formControlName="responsableApellidos" type="text" class="field" />
        </label>
        <label class="space-y-2 md:col-span-2">
          <span class="field-label">Responsable cargo</span>
          <input formControlName="responsableCargo" type="text" class="field" />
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
          styleClass="rounded-full !border-[var(--app-blue)] !bg-[var(--app-blue)]"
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
export class ShelterFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly locationsService = inject(LocationsService);

  readonly profile = input<AlbergueDto | null>(null);
  readonly submitting = input(false);
  readonly errorMessage = input('');
  readonly formSubmitted = output<ActualizarAlbergueRequest>();

  protected readonly form = this.fb.group({
    logoUrl: ['', [optionalUrlValidator('urlFormat')]],
    nombre: ['', Validators.required],
    anioFundacion: [null as number | null, [Validators.required, yearRangeValidator(1900, 2026, 'foundationYearRange')]],
    departamentoId: ['', Validators.required],
    provinciaId: ['', Validators.required],
    distritoId: ['', Validators.required],
    direccion: ['', Validators.required],
    telefonoFijo: ['', [optionalExactPatternValidator(REGISTRATION_PATTERNS.telefonoFijo, 'fixedPhoneFormat')]],
    celular: ['', [exactPatternValidator(REGISTRATION_PATTERNS.celular, 'cellphoneFormat')]],
    emailContacto: ['', [Validators.required, Validators.email]],
    descripcion: ['', Validators.required],
    sitioWeb: ['', [optionalUrlValidator('urlFormat')]],
    responsableNombres: ['', Validators.required],
    responsableApellidos: ['', Validators.required],
    responsableCargo: ['', Validators.required],
  });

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
        logoUrl: profile.logoUrl ?? '',
        nombre: profile.nombre,
        anioFundacion: profile.anioFundacion,
        departamentoId: department?.id ?? '',
        provinciaId: province?.id ?? '',
        distritoId: district?.id ?? '',
        direccion: profile.direccion,
        telefonoFijo: profile.telefonoFijo ?? '',
        celular: profile.celular ?? '',
        emailContacto: profile.emailContacto,
        descripcion: profile.descripcion,
        sitioWeb: profile.sitioWeb ?? '',
        responsableNombres: profile.responsableNombres,
        responsableApellidos: profile.responsableApellidos,
        responsableCargo: profile.responsableCargo,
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

    this.formSubmitted.emit({
      logoUrl: normalizeOptional(raw.logoUrl),
      nombre: (raw.nombre ?? '').trim(),
      anioFundacion: Number(raw.anioFundacion),
      departamento: department?.name ?? '',
      provincia: province?.name ?? '',
      distrito: district?.name ?? '',
      direccion: (raw.direccion ?? '').trim(),
      telefonoFijo: normalizeOptional(raw.telefonoFijo),
      celular: normalizeOptional(raw.celular),
      emailContacto: (raw.emailContacto ?? '').trim(),
      descripcion: (raw.descripcion ?? '').trim(),
      sitioWeb: normalizeOptional(raw.sitioWeb),
      responsableNombres: (raw.responsableNombres ?? '').trim(),
      responsableApellidos: (raw.responsableApellidos ?? '').trim(),
      responsableCargo: (raw.responsableCargo ?? '').trim(),
    });
  }

  private syncLocationOptions(): void {
    this.provinces.set(this.locationsService.getProvinces(this.form.controls.departamentoId.value ?? ''));
    this.districts.set(this.locationsService.getDistricts(this.form.controls.provinciaId.value ?? ''));
  }
}

function normalizeOptional(value: string | null | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}
