import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { ButtonModule } from 'primeng/button';

import { AuthErrorResponse } from '../../../core/models/auth.model';
import { Department, District, Province } from '../../../core/models/locations.models';
import { RegisterShelterRequest } from '../../../core/models/shelter-registration.model';
import { LocationsService } from '../../../core/services/locations.service';
import { MockDataService } from '../../../core/services/mock-data.service';
import { RegistrationService } from '../../../core/services/registration.service';
import { getAuthFieldErrors } from '../../../core/utils/auth-api-error.util';
import {
  REGISTRATION_PATTERNS,
  exactPatternValidator,
  matchingFieldsValidator,
  optionalExactPatternValidator,
  optionalUrlValidator,
  yearRangeValidator,
} from '../../../core/validators/registration-validators';

@Component({
  selector: 'app-register-shelter-form',
  imports: [ReactiveFormsModule, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="rounded-[2rem] bg-white p-6 shadow-sm shadow-slate-200/70 sm:p-8">
      <div class="space-y-2">
        <h2 class="text-3xl font-semibold tracking-tight text-[var(--app-blue)]">
          Registro de albergue
        </h2>
        <p class="text-sm leading-7 text-slate-600">
          Registra tu organizacion y crea el acceso principal para gestionar publicaciones y solicitudes.
        </p>
      </div>

      <form class="mt-8 space-y-8" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <div class="grid gap-5 md:grid-cols-2">
          <label class="space-y-2 md:col-span-2">
            <span class="text-sm font-medium text-slate-700">Logo URL</span>
            <input formControlName="logoUrl" type="url" class="field" [class.field-error]="fieldInvalid('logoUrl')" />
            @if (fieldError('logoUrl')) {
              <p class="text-xs text-rose-600">{{ fieldError('logoUrl') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Nombre</span>
            <input formControlName="nombre" type="text" class="field" [class.field-error]="fieldInvalid('nombre')" />
            @if (fieldError('nombre')) {
              <p class="text-xs text-rose-600">{{ fieldError('nombre') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">RUC</span>
            <input formControlName="ruc" type="text" inputmode="numeric" maxlength="11" class="field" [class.field-error]="fieldInvalid('ruc')" />
            @if (fieldError('ruc')) {
              <p class="text-xs text-rose-600">{{ fieldError('ruc') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Año de fundacion</span>
            <input formControlName="anioFundacion" type="number" min="1900" max="2026" class="field" [class.field-error]="fieldInvalid('anioFundacion')" />
            @if (fieldError('anioFundacion')) {
              <p class="text-xs text-rose-600">{{ fieldError('anioFundacion') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Telefono fijo</span>
            <input formControlName="telefonoFijo" type="text" inputmode="numeric" maxlength="9" class="field" [class.field-error]="fieldInvalid('telefonoFijo')" />
            @if (fieldError('telefonoFijo')) {
              <p class="text-xs text-rose-600">{{ fieldError('telefonoFijo') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Departamento</span>
            <select formControlName="departamento" class="field" [class.field-error]="fieldInvalid('departamento')">
              <option value="">Selecciona un departamento</option>
              @for (department of departments; track department.id) {
                <option [value]="department.id">{{ department.name }}</option>
              }
            </select>
            @if (fieldError('departamento')) {
              <p class="text-xs text-rose-600">{{ fieldError('departamento') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Provincia</span>
            <select formControlName="provincia" class="field" [class.field-error]="fieldInvalid('provincia')">
              <option value="">Selecciona una provincia</option>
              @for (province of provinces(); track province.id) {
                <option [value]="province.id">{{ province.name }}</option>
              }
            </select>
            @if (fieldError('provincia')) {
              <p class="text-xs text-rose-600">{{ fieldError('provincia') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Distrito</span>
            <select formControlName="distrito" class="field" [class.field-error]="fieldInvalid('distrito')">
              <option value="">Selecciona un distrito</option>
              @for (district of districts(); track district.id) {
                <option [value]="district.id">{{ district.name }}</option>
              }
            </select>
            @if (fieldError('distrito')) {
              <p class="text-xs text-rose-600">{{ fieldError('distrito') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Celular</span>
            <input formControlName="celular" type="text" inputmode="numeric" maxlength="9" class="field" [class.field-error]="fieldInvalid('celular')" />
            @if (fieldError('celular')) {
              <p class="text-xs text-rose-600">{{ fieldError('celular') }}</p>
            }
          </label>

          <label class="space-y-2 md:col-span-2">
            <span class="text-sm font-medium text-slate-700">Direccion</span>
            <input formControlName="direccion" type="text" class="field" [class.field-error]="fieldInvalid('direccion')" />
            @if (fieldError('direccion')) {
              <p class="text-xs text-rose-600">{{ fieldError('direccion') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Email de contacto</span>
            <span class="block text-xs text-slate-500">Correo publico del albergue para adopciones y consultas.</span>
            <input formControlName="emailContacto" type="email" class="field" [class.field-error]="fieldInvalid('emailContacto')" />
            @if (fieldError('emailContacto')) {
              <p class="text-xs text-rose-600">{{ fieldError('emailContacto') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Sitio web</span>
            <input formControlName="sitioWeb" type="url" class="field" [class.field-error]="fieldInvalid('sitioWeb')" />
            @if (fieldError('sitioWeb')) {
              <p class="text-xs text-rose-600">{{ fieldError('sitioWeb') }}</p>
            }
          </label>

          <label class="space-y-2 md:col-span-2">
            <span class="text-sm font-medium text-slate-700">Descripcion</span>
            <textarea formControlName="descripcion" rows="4" class="field resize-none" [class.field-error]="fieldInvalid('descripcion')"></textarea>
            @if (fieldError('descripcion')) {
              <p class="text-xs text-rose-600">{{ fieldError('descripcion') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Responsable nombres</span>
            <input formControlName="responsableNombres" type="text" class="field" [class.field-error]="fieldInvalid('responsableNombres')" />
            @if (fieldError('responsableNombres')) {
              <p class="text-xs text-rose-600">{{ fieldError('responsableNombres') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Responsable apellidos</span>
            <input formControlName="responsableApellidos" type="text" class="field" [class.field-error]="fieldInvalid('responsableApellidos')" />
            @if (fieldError('responsableApellidos')) {
              <p class="text-xs text-rose-600">{{ fieldError('responsableApellidos') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Responsable DNI</span>
            <input formControlName="responsableDni" type="text" inputmode="numeric" maxlength="8" class="field" [class.field-error]="fieldInvalid('responsableDni')" />
            @if (fieldError('responsableDni')) {
              <p class="text-xs text-rose-600">{{ fieldError('responsableDni') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Responsable cargo</span>
            <input formControlName="responsableCargo" type="text" class="field" [class.field-error]="fieldInvalid('responsableCargo')" />
            @if (fieldError('responsableCargo')) {
              <p class="text-xs text-rose-600">{{ fieldError('responsableCargo') }}</p>
            }
          </label>

          <label class="space-y-2 md:col-span-2">
            <span class="text-sm font-medium text-slate-700">Responsable email</span>
            <span class="block text-xs text-slate-500">Este correo sera el usado para iniciar sesion.</span>
            <input formControlName="responsableEmail" type="email" class="field" [class.field-error]="fieldInvalid('responsableEmail')" />
            @if (fieldError('responsableEmail')) {
              <p class="text-xs text-rose-600">{{ fieldError('responsableEmail') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Password</span>
            <input formControlName="password" type="password" class="field" [class.field-error]="fieldInvalid('password')" />
            @if (fieldError('password')) {
              <p class="text-xs text-rose-600">{{ fieldError('password') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Confirmar password</span>
            <input formControlName="confirmPassword" type="password" class="field" [class.field-error]="fieldInvalid('confirmPassword')" />
            @if (fieldError('confirmPassword')) {
              <p class="text-xs text-rose-600">{{ fieldError('confirmPassword') }}</p>
            }
          </label>
        </div>

        <label
          class="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600"
          [class.ring-1]="fieldInvalid('aceptaTerminos')"
          [class.ring-rose-200]="fieldInvalid('aceptaTerminos')"
        >
          <input formControlName="aceptaTerminos" type="checkbox" class="mt-1 h-4 w-4 rounded border-slate-300 text-[var(--app-green)]" />
          <span>Acepto los terminos y condiciones para continuar con el registro.</span>
        </label>
        @if (fieldError('aceptaTerminos')) {
          <p class="-mt-5 text-xs text-rose-600">{{ fieldError('aceptaTerminos') }}</p>
        }

        @if (errorMessage()) {
          <div class="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {{ errorMessage() }}
          </div>
        }

        <div class="flex flex-wrap justify-end gap-3">
          <p-button
            type="submit"
            label="Registrarme como albergue"
            [loading]="loading()"
            [disabled]="loading()"
            styleClass="rounded-full !border-[var(--app-blue)] !bg-[var(--app-blue)]"
          />
        </div>
      </form>
    </section>
  `,
  styles: [`
    .field {
      width: 100%;
      border-radius: 0.9rem;
      border: 1px solid #dbe2ea;
      background: #fff;
      padding: 0.9rem 1rem;
      color: #0f172a;
      outline: none;
      box-shadow: none;
    }

    .field:focus {
      border-color: #10b981;
      box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.12);
    }

    .field-error {
      border-color: #fda4af;
    }
  `],
})
export class RegisterShelterFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly mockDataService = inject(MockDataService);
  private readonly locationsService = inject(LocationsService);
  private readonly registrationService = inject(RegistrationService);

  protected readonly form = this.fb.group({
    logoUrl: ['', [optionalUrlValidator('urlFormat')]],
    nombre: ['', Validators.required],
    ruc: ['', [optionalExactPatternValidator(REGISTRATION_PATTERNS.ruc, 'rucFormat')]],
    anioFundacion: [null as number | null, [Validators.required, yearRangeValidator(1900, 2026, 'foundationYearRange')]],
    departamento: ['', Validators.required],
    provincia: ['', Validators.required],
    distrito: ['', Validators.required],
    direccion: ['', Validators.required],
    telefonoFijo: ['', [optionalExactPatternValidator(REGISTRATION_PATTERNS.telefonoFijo, 'fixedPhoneFormat')]],
    celular: ['', [Validators.required, exactPatternValidator(REGISTRATION_PATTERNS.celular, 'cellphoneFormat')]],
    emailContacto: ['', [Validators.required, Validators.email]],
    descripcion: ['', Validators.required],
    sitioWeb: ['', [optionalUrlValidator('urlFormat')]],
    responsableNombres: ['', Validators.required],
    responsableApellidos: ['', Validators.required],
    responsableDni: ['', [Validators.required, exactPatternValidator(REGISTRATION_PATTERNS.dni, 'dniFormat')]],
    responsableCargo: ['', Validators.required],
    responsableEmail: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, exactPatternValidator(REGISTRATION_PATTERNS.password, 'passwordStrength')]],
    confirmPassword: ['', Validators.required],
    aceptaTerminos: [false, Validators.requiredTrue],
  }, {
    validators: matchingFieldsValidator('password', 'confirmPassword', 'passwordMismatch'),
  });

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly submitAttempted = signal(false);
  protected readonly fieldErrors = signal<Record<string, string>>({});
  protected readonly departments = this.locationsService.getDepartments();
  protected readonly provinces = signal<Province[]>([]);
  protected readonly districts = signal<District[]>([]);

  constructor() {
    this.form.patchValue(this.mockDataService.getShelterRegistrationDraft());
    this.syncLocationOptions();

    this.form.controls.departamento.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((departmentId) => {
        this.provinces.set(this.locationsService.getProvinces(departmentId ?? ''));
        this.districts.set([]);
        this.form.controls.provincia.setValue('');
        this.form.controls.distrito.setValue('');
      });

    this.form.controls.provincia.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((provinceId) => {
        this.districts.set(this.locationsService.getDistricts(provinceId ?? ''));
        this.form.controls.distrito.setValue('');
      });
  }

  protected fieldInvalid(controlName: keyof RegisterShelterRequest): boolean {
    return !!this.fieldError(controlName);
  }

  protected fieldError(controlName: keyof RegisterShelterRequest): string | null {
    const serverError = this.fieldErrors()[controlName];

    if (serverError) {
      return serverError;
    }

    const control = this.form.controls[controlName];
    const shouldShow = this.submitAttempted() || control.touched;

    if (!shouldShow) {
      return null;
    }

    if (control.hasError('required')) {
      return 'Este campo es obligatorio.';
    }

    if (control.hasError('requiredTrue')) {
      return 'Debes aceptar los terminos y condiciones.';
    }

    if (control.hasError('email')) {
      return 'Ingresa un correo valido.';
    }

    if (control.hasError('dniFormat')) {
      return 'El DNI debe tener 8 digitos.';
    }

    if (control.hasError('rucFormat')) {
      return 'El RUC debe tener 11 digitos.';
    }

    if (control.hasError('foundationYearRange')) {
      return 'El año de fundacion debe estar entre 1900 y 2026.';
    }

    if (control.hasError('fixedPhoneFormat')) {
      return 'El telefono fijo debe tener entre 7 y 9 digitos.';
    }

    if (control.hasError('cellphoneFormat')) {
      return 'El celular debe tener 9 digitos y empezar en 9.';
    }

    if (control.hasError('urlFormat')) {
      return 'Ingresa una URL valida.';
    }

    if (control.hasError('passwordStrength')) {
      return 'La contrasena debe tener minimo 8 caracteres, una mayuscula, una minuscula y un digito.';
    }

    if (control.hasError('passwordMismatch')) {
      return 'Las contrasenas no coinciden.';
    }

    return null;
  }

  protected submit(): void {
    if (this.loading()) {
      return;
    }

    this.submitAttempted.set(true);
    this.errorMessage.set('');
    this.fieldErrors.set({});

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.form.updateValueAndValidity();
      this.errorMessage.set('Revisa los campos marcados antes de continuar.');
      return;
    }

    const payload = this.buildRequestPayload();

    this.loading.set(true);

    this.registrationService
      .registerShelter(payload)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => {
          void this.router.navigate(['/']);
        },
        error: (error: AuthErrorResponse) => {
          this.fieldErrors.set(getAuthFieldErrors(error));
          this.errorMessage.set(error.message);
        },
      });
  }

  private buildRequestPayload(): RegisterShelterRequest {
    const raw = this.form.getRawValue();
    const department = this.findSelectedEntity(this.departments, raw.departamento ?? '');
    const province = this.findSelectedEntity(this.provinces(), raw.provincia ?? '');
    const district = this.findSelectedEntity(this.districts(), raw.distrito ?? '');

    return {
      ...raw,
      anioFundacion: Number(raw.anioFundacion),
      departamento: department?.name ?? '',
      provincia: province?.name ?? '',
      distrito: district?.name ?? '',
    } as RegisterShelterRequest;
  }

  private findSelectedEntity<T extends Department | Province | District>(
    items: T[],
    id: string,
  ): T | undefined {
    return items.find((item) => item.id === id);
  }

  private syncLocationOptions(): void {
    this.provinces.set(this.locationsService.getProvinces(this.form.controls.departamento.value ?? ''));
    this.districts.set(this.locationsService.getDistricts(this.form.controls.provincia.value ?? ''));
  }
}
