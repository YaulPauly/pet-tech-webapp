import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { ButtonModule } from 'primeng/button';

import {
  RegisterAdopterGender,
  RegisterAdopterRequest,
} from '../../../core/models/adopter-registration.model';
import { AuthErrorResponse } from '../../../core/models/auth.model';
import { Department, District, Province } from '../../../core/models/locations.models';
import { LocationsService } from '../../../core/services/locations.service';
import { MockDataService } from '../../../core/services/mock-data.service';
import { RegistrationService } from '../../../core/services/registration.service';
import { ADOPTER_GENDER_OPTIONS } from '../../../core/utils/adopter-gender.util';
import { getAuthFieldErrors } from '../../../core/utils/auth-api-error.util';
import {
  REGISTRATION_PATTERNS,
  allowedValuesValidator,
  exactPatternValidator,
  matchingFieldsValidator,
} from '../../../core/validators/registration-validators';

@Component({
  selector: 'app-register-adopter-form',
  imports: [ReactiveFormsModule, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="mt-10 rounded-[2rem] bg-white p-6 shadow-sm shadow-slate-200/70 sm:p-8">
      <div class="space-y-2">
        <h2 class="text-3xl font-semibold tracking-tight text-[var(--app-blue)]">
          Registro como adoptante
        </h2>
        <p class="text-sm leading-7 text-slate-600">
          Completa tus datos para crear tu cuenta y empezar a postular a mascotas en adopcion.
        </p>
      </div>

      <form class="mt-8 space-y-8" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <div class="grid gap-5 md:grid-cols-2">
          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Nombres</span>
            <input formControlName="nombres" type="text" class="field" [class.field-error]="fieldInvalid('nombres')" />
            @if (fieldError('nombres')) {
              <p class="text-xs text-rose-600">{{ fieldError('nombres') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Apellidos</span>
            <input formControlName="apellidos" type="text" class="field" [class.field-error]="fieldInvalid('apellidos')" />
            @if (fieldError('apellidos')) {
              <p class="text-xs text-rose-600">{{ fieldError('apellidos') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">DNI</span>
            <input formControlName="dni" type="text" inputmode="numeric" maxlength="8" class="field" [class.field-error]="fieldInvalid('dni')" />
            @if (fieldError('dni')) {
              <p class="text-xs text-rose-600">{{ fieldError('dni') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Fecha de nacimiento</span>
            <input formControlName="fechaNacimiento" type="date" class="field" [class.field-error]="fieldInvalid('fechaNacimiento')" />
            @if (fieldError('fechaNacimiento')) {
              <p class="text-xs text-rose-600">{{ fieldError('fechaNacimiento') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Genero</span>
            <select formControlName="genero" class="field" [class.field-error]="fieldInvalid('genero')">
              <option value="">Selecciona una opcion</option>
              @for (genderOption of genderOptions; track genderOption.value) {
                <option [value]="genderOption.value">{{ genderOption.label }}</option>
              }
            </select>
            @if (fieldError('genero')) {
              <p class="text-xs text-rose-600">{{ fieldError('genero') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Celular</span>
            <input formControlName="celular" type="text" inputmode="numeric" maxlength="9" class="field" [class.field-error]="fieldInvalid('celular')" />
            @if (fieldError('celular')) {
              <p class="text-xs text-rose-600">{{ fieldError('celular') }}</p>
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

          <label class="space-y-2 md:col-span-2">
            <span class="text-sm font-medium text-slate-700">Direccion</span>
            <input formControlName="direccion" type="text" class="field" [class.field-error]="fieldInvalid('direccion')" />
            @if (fieldError('direccion')) {
              <p class="text-xs text-rose-600">{{ fieldError('direccion') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Email</span>
            <input formControlName="email" type="email" class="field" [class.field-error]="fieldInvalid('email')" />
            @if (fieldError('email')) {
              <p class="text-xs text-rose-600">{{ fieldError('email') }}</p>
            }
          </label>

          <label class="space-y-2">
            <span class="text-sm font-medium text-slate-700">Password</span>
            <input formControlName="password" type="password" class="field" [class.field-error]="fieldInvalid('password')" />
            @if (fieldError('password')) {
              <p class="text-xs text-rose-600">{{ fieldError('password') }}</p>
            }
          </label>

          <label class="space-y-2 md:col-span-2">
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
            label="Registrarme como adoptante"
            [loading]="loading()"
            [disabled]="loading()"
            styleClass="rounded-full !border-[var(--app-green)] !bg-[var(--app-green)]"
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
export class RegisterAdopterFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly mockDataService = inject(MockDataService);
  private readonly locationsService = inject(LocationsService);
  private readonly registrationService = inject(RegistrationService);

  protected readonly form = this.fb.nonNullable.group({
    nombres: ['', Validators.required],
    apellidos: ['', Validators.required],
    dni: ['', [Validators.required, exactPatternValidator(REGISTRATION_PATTERNS.dni, 'dniFormat')]],
    fechaNacimiento: ['', Validators.required],
    genero: [
      '' as '' | RegisterAdopterGender,
      [Validators.required, allowedValuesValidator(['M', 'F', 'OTRO'], 'genderFormat')],
    ],
    celular: [
      '',
      [Validators.required, exactPatternValidator(REGISTRATION_PATTERNS.celular, 'cellphoneFormat')],
    ],
    departamento: ['', Validators.required],
    provincia: ['', Validators.required],
    distrito: ['', Validators.required],
    direccion: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: [
      '',
      [Validators.required, exactPatternValidator(REGISTRATION_PATTERNS.password, 'passwordStrength')],
    ],
    confirmPassword: ['', Validators.required],
    aceptaTerminos: [false, Validators.requiredTrue],
  }, {
    validators: matchingFieldsValidator('password', 'confirmPassword', 'passwordMismatch'),
  });

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly submitAttempted = signal(false);
  protected readonly fieldErrors = signal<Record<string, string>>({});
  protected readonly genderOptions = ADOPTER_GENDER_OPTIONS;
  protected readonly departments = this.locationsService.getDepartments();
  protected readonly provinces = signal<Province[]>([]);
  protected readonly districts = signal<District[]>([]);

  constructor() {
    const draft = this.mockDataService.getAdopterRegistrationDraft();
    this.form.patchValue(draft);
    this.syncLocationOptions();

    this.form.controls.departamento.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((departmentId) => {
        this.provinces.set(this.locationsService.getProvinces(departmentId));
        this.districts.set([]);
        this.form.controls.provincia.setValue('');
        this.form.controls.distrito.setValue('');
      });

    this.form.controls.provincia.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((provinceId) => {
        this.districts.set(this.locationsService.getDistricts(provinceId));
        this.form.controls.distrito.setValue('');
      });
  }

  protected fieldInvalid(controlName: keyof RegisterAdopterRequest): boolean {
    return !!this.fieldError(controlName);
  }

  protected fieldError(controlName: keyof RegisterAdopterRequest): string | null {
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

    if (control.hasError('genderFormat')) {
      return 'Selecciona femenino, masculino u otro.';
    }

    if (control.hasError('cellphoneFormat')) {
      return 'El celular debe tener 9 digitos y empezar en 9.';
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
      .registerAdopter(payload)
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

  private buildRequestPayload(): RegisterAdopterRequest {
    const raw = this.form.getRawValue();
    const department = this.findSelectedEntity(this.departments, raw.departamento);
    const province = this.findSelectedEntity(this.provinces(), raw.provincia);
    const district = this.findSelectedEntity(this.districts(), raw.distrito);

    return {
      ...raw,
      genero: raw.genero as RegisterAdopterGender,
      departamento: department?.name ?? '',
      provincia: province?.name ?? '',
      distrito: district?.name ?? '',
    };
  }

  private findSelectedEntity<T extends Department | Province | District>(
    items: T[],
    id: string,
  ): T | undefined {
    return items.find((item) => item.id === id);
  }

  private syncLocationOptions(): void {
    this.provinces.set(this.locationsService.getProvinces(this.form.controls.departamento.value));
    this.districts.set(this.locationsService.getDistricts(this.form.controls.provincia.value));
  }
}
