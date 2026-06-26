import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { ButtonModule } from 'primeng/button';

import { AuthErrorResponse, LoginRequest } from '../../core/models/auth.model';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-screen">

      <!-- Left panel -->
      <div class="relative hidden overflow-hidden lg:flex lg:w-1/2 flex-col items-center justify-center bg-gradient-to-br from-[#10b981] to-[#065f46] p-10 text-white">
        <div class="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/10"></div>
        <div class="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-white/10"></div>

        <div class="relative z-10 w-full max-w-xs">
          <div class="rounded-3xl bg-white p-3 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=80"
              alt="Persona con mascotas"
              class="h-52 w-full rounded-2xl object-cover"
            />
            <div class="py-4 text-center">
              <p class="text-base font-black tracking-[0.2em] text-emerald-700">PET ADOPT</p>
              <p class="text-[10px] font-semibold tracking-[0.22em] text-slate-400 uppercase">
                YOUR NEW BEST FRIEND AWAITS!
              </p>
              <div class="mt-2 flex justify-center">
                <i class="pi pi-heart-fill text-emerald-500"></i>
              </div>
            </div>
          </div>

          <div class="mt-8 text-center">
            <h2 class="text-2xl font-bold leading-tight">
              Bienvenido de nuevo a AdoptaTech
            </h2>
            <p class="mt-2 text-sm text-emerald-100">
              Tu próximo mejor amigo te está esperando
            </p>
            <div class="mt-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-5 py-2 text-sm font-medium backdrop-blur-sm">
              <i class="pi pi-heart-fill text-red-300 text-xs"></i>
              +5,000 mascotas adoptadas
            </div>
          </div>
        </div>
      </div>

      <!-- Right panel -->
      <div class="flex w-full items-center justify-center bg-white px-6 py-12 lg:w-1/2">
        <div class="w-full max-w-md">
          <a
            routerLink="/"
            class="inline-flex items-center gap-2 text-sm font-medium text-[var(--app-blue)] transition hover:underline"
          >
            <i class="pi pi-arrow-left text-xs"></i>
            Volver al inicio
          </a>

          <h1 class="mt-6 text-3xl font-bold text-slate-900">Inicia sesión</h1>
          <p class="mt-2 text-sm text-slate-500">
            Ingresa tus credenciales para acceder a tu cuenta
          </p>

          <form [formGroup]="form" (ngSubmit)="submit()" class="mt-8 space-y-5">

            <!-- Email -->
            <div class="space-y-1.5">
              <label for="email" class="block text-sm font-medium text-slate-700">
                Correo electrónico
              </label>
              <div class="relative">
                <i class="pi pi-envelope absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
                <input
                  id="email"
                  type="email"
                  formControlName="email"
                  placeholder="ejemplo@correo.com"
                  class="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[var(--app-green)] focus:ring-2 focus:ring-[var(--app-green)]/20"
                  [class.border-red-300]="emailInvalid()"
                />
              </div>
              @if (form.get('email')!.invalid && form.get('email')!.touched) {
                <p class="text-xs text-red-500">Ingresa un correo válido.</p>
              } @else if (fieldErrors()['email']) {
                <p class="text-xs text-red-500">{{ fieldErrors()['email'] }}</p>
              }
            </div>

            <!-- Password -->
            <div class="space-y-1.5">
              <div class="flex items-center justify-between">
                <label for="password" class="block text-sm font-medium text-slate-700">
                  Contraseña
                </label>
                <a href="#" class="text-xs font-medium text-[var(--app-green)] hover:underline">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
              <div class="relative">
                <i class="pi pi-lock absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
                <input
                  id="password"
                  [type]="showPassword() ? 'text' : 'password'"
                  formControlName="password"
                  placeholder="••••••••"
                  class="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-10 pr-11 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[var(--app-green)] focus:ring-2 focus:ring-[var(--app-green)]/20"
                  [class.border-red-300]="passwordInvalid()"
                />
                <button
                  type="button"
                  (click)="showPassword.update((v) => !v)"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                  [attr.aria-label]="showPassword() ? 'Ocultar contraseña' : 'Mostrar contraseña'"
                >
                  <i class="pi text-sm" [class.pi-eye]="!showPassword()" [class.pi-eye-slash]="showPassword()"></i>
                </button>
              </div>
              @if (form.get('password')!.invalid && form.get('password')!.touched) {
                <p class="text-xs text-red-500">La contraseña debe tener al menos 6 caracteres.</p>
              } @else if (fieldErrors()['password']) {
                <p class="text-xs text-red-500">{{ fieldErrors()['password'] }}</p>
              }
            </div>

            <!-- Remember me -->
            <div class="flex items-center gap-2.5">
              <input
                id="rememberMe"
                type="checkbox"
                formControlName="rememberMe"
                class="h-4 w-4 rounded border-slate-300 accent-[var(--app-green)]"
              />
              <label for="rememberMe" class="cursor-pointer select-none text-sm text-slate-600">
                Mantener sesión Iniciada
              </label>
            </div>

            @if (errorMessage()) {
              <div class="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {{ errorMessage() }}
              </div>
            }

            <p-button
              type="submit"
              label="Iniciar Sesión"
              [loading]="loading()"
              styleClass="w-full !bg-[var(--app-green)] !border-[var(--app-green)] hover:!opacity-90"
            />

            <div class="flex items-center gap-3 py-1">
              <div class="h-px flex-1 bg-slate-200"></div>
              <span class="text-xs text-slate-400">O continúa con</span>
              <div class="h-px flex-1 bg-slate-200"></div>
            </div>

            <button
              type="button"
              class="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 active:bg-slate-100"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              O inicia sesión con Google
            </button>

          </form>

          <p class="mt-7 text-center text-sm text-slate-500">
            ¿No tienes una cuenta?
            <a routerLink="/registrarse" class="font-semibold text-[var(--app-green)] hover:underline">
              Regístrate aquí
            </a>
          </p>

        </div>
      </div>

    </div>
  `,
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  protected readonly showPassword = signal(false);
  protected readonly loading = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly fieldErrors = signal<Record<string, string>>({});

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rememberMe: [false],
  });

  constructor() {
    this.title.setTitle('Inicio de Sesión - AdoptaTech');
  }

  protected emailInvalid(): boolean {
    const ctrl = this.form.get('email')!;
    return (ctrl.invalid && ctrl.touched) || !!this.fieldErrors()['email'];
  }

  protected passwordInvalid(): boolean {
    const ctrl = this.form.get('password')!;
    return (ctrl.invalid && ctrl.touched) || !!this.fieldErrors()['password'];
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');
    this.fieldErrors.set({});

    const { email, password } = this.form.value;
    const payload: LoginRequest = { email: email!, password: password! };

    this.authService
      .login(payload)
      .subscribe({
        next: () => this.router.navigate(['/']),
        error: (err: AuthErrorResponse) => {
          this.loading.set(false);

          if (err.errores?.length) {
            const map: Record<string, string> = {};
            err.errores.forEach((e) => (map[e.campo] = e.mensaje));
            this.fieldErrors.set(map);
          }

          this.errorMessage.set(err.message);
        },
      });
  }
}
