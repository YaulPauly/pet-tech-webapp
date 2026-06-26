import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from 'primeng/button';

import { MockDataService } from '../../core/services/mock-data.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="sticky top-0 z-50 bg-[#0F172A] text-white shadow-sm">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a routerLink="/" class="flex items-center gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/14 text-xl">
            🐾
          </div>
          <p class="text-lg font-semibold tracking-tight">AdoptaTech</p>
        </a>

        <nav class="hidden items-center gap-2 md:flex">
          @for (item of navItems(); track item.route) {
            <a
              [routerLink]="item.route"
              routerLinkActive="border-b-2 border-[#10B981] text-white"
              [routerLinkActiveOptions]="{ exact: item.route === '/' }"
              class="border-b-2 border-transparent px-1 py-2 text-sm font-medium text-white/80 transition hover:text-white"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <div class="hidden items-center gap-3 md:flex">
          @if (isAuthenticated()) {
            @if (canPublishPets()) {
              <p-button
                label="Publicar Mascota"
                routerLink="/mascotas/nueva"
                styleClass="rounded-full !border-[var(--app-green)] !bg-[var(--app-green)]"
              />
            }
            <p-button
              label="Mi Perfil"
              [text]="true"
              [routerLink]="profileRoute()"
              styleClass="rounded-full !text-white"
            />
            <p-button
              label="Cerrar Sesion"
              [outlined]="true"
              (onClick)="logout()"
              styleClass="rounded-full !border-white/35 !text-white"
            />
          } @else {
            <p-button
              label="Iniciar Sesion"
              [text]="true"
              routerLink="/iniciar-sesion"
              styleClass="rounded-full !text-white"
            />
            <p-button
              label="Registrarse"
              routerLink="/registrarse"
              styleClass="rounded-full !border-[var(--app-green)] !bg-[var(--app-green)]"
            />
          }
        </div>

        <button
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-white md:hidden"
          (click)="menuOpen.update((value) => !value)"
          [attr.aria-expanded]="menuOpen()"
          aria-label="Abrir menu"
        >
          <i class="pi" [class.pi-bars]="!menuOpen()" [class.pi-times]="menuOpen()"></i>
        </button>
      </div>

      @if (showMobileMenu()) {
        <div class="border-t border-white/15 bg-[#0F172A] px-4 py-4 md:hidden">
          <nav class="flex flex-col gap-2">
            @for (item of navItems(); track item.route) {
              <a
                [routerLink]="item.route"
                [routerLinkActiveOptions]="{ exact: item.route === '/' }"
                routerLinkActive="border-l-2 border-[#10B981] bg-white/5 text-white"
                class="border-l-2 border-transparent px-4 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10"
                (click)="menuOpen.set(false)"
              >
                {{ item.label }}
              </a>
            }
            <div class="mt-3 grid gap-2">
              @if (isAuthenticated()) {
                @if (canPublishPets()) {
                  <p-button
                    label="Publicar Mascota"
                    routerLink="/mascotas/nueva"
                    (onClick)="menuOpen.set(false)"
                    styleClass="w-full rounded-xl !border-[var(--app-green)] !bg-[var(--app-green)]"
                  />
                }
                <p-button
                  label="Mi Perfil"
                  [outlined]="true"
                  [routerLink]="profileRoute()"
                  (onClick)="menuOpen.set(false)"
                  styleClass="w-full rounded-xl !border-white/35 !text-white"
                />
                <p-button
                  label="Cerrar Sesion"
                  [outlined]="true"
                  (onClick)="logout()"
                  styleClass="w-full rounded-xl !border-white/35 !text-white"
                />
              } @else {
                <p-button
                  label="Iniciar Sesion"
                  [outlined]="true"
                  routerLink="/iniciar-sesion"
                  styleClass="w-full rounded-xl !border-white/35 !text-white"
                />
                <p-button
                  label="Registrarse"
                  routerLink="/registrarse"
                  styleClass="w-full rounded-xl !border-[var(--app-green)] !bg-[var(--app-green)]"
                />
              }
            </div>
          </nav>
        </div>
      }
    </header>
  `,
})
export class NavbarComponent {
  private readonly mockDataService = inject(MockDataService);
  private readonly authService = inject(AuthService);

  protected readonly navItems = computed(() => this.mockDataService.getNavItems());
  protected readonly menuOpen = signal(false);
  protected readonly showMobileMenu = computed(() => this.menuOpen());
  protected readonly currentUser = this.authService.currentUser;
  protected readonly isAuthenticated = this.authService.isAuthenticated;
  protected readonly profileRoute = computed(() =>
    this.currentUser()?.rol === 'ALBERGUE' ? '/mi-albergue' : '/mi-adoptante',
  );
  protected readonly canPublishPets = computed(
    () => this.currentUser()?.rol === 'ALBERGUE',
  );

  protected logout(): void {
    this.authService.logout();
    this.menuOpen.set(false);
  }
}
