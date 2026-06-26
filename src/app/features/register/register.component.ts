import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MockDataService } from '../../core/services/mock-data.service';
import { RegisterAdopterFormComponent } from './components/register-adopter-form.component';
import { RegisterOptionCardComponent } from './components/register-option-card.component';
import { RegisterShelterFormComponent } from './components/register-shelter-form.component';
import { RegisterVisualPanelComponent } from './components/register-visual-panel.component';

@Component({
  selector: 'app-register',
  imports: [
    RouterLink,
    RegisterOptionCardComponent,
    RegisterVisualPanelComponent,
    RegisterAdopterFormComponent,
    RegisterShelterFormComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="min-h-screen bg-[var(--app-cream)] lg:h-[calc(100vh-74px)] lg:overflow-hidden lg:grid lg:grid-cols-[0.95fr_1.3fr]">
      <app-register-visual-panel
        [title]="visual().title"
        [description]="visual().description"
        [imageUrl]="visual().imageUrl"
        [sealTitle]="visual().sealTitle"
        [sealSubtitle]="visual().sealSubtitle"
      />

      <div class="flex min-h-screen items-center justify-center px-4 py-10 sm:px-8 lg:min-h-0 lg:items-start lg:overflow-y-auto lg:px-12">
        <div class="w-full max-w-4xl lg:py-8">
          <a
            routerLink="/"
            class="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--app-blue)] transition hover:underline"
          >
            <i class="pi pi-arrow-left text-xs"></i>
            Volver al inicio
          </a>

          @if (!selectedAccountType()) {
            <div class="text-center">
              <h1 class="text-4xl font-semibold tracking-tight text-[var(--app-blue)] sm:text-5xl">
                ¿Cómo te quieres registrar?
              </h1>
              <p class="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Elige el tipo de cuenta que mejor te describe para comenzar.
              </p>
            </div>

            <div class="mt-10 grid gap-6 xl:grid-cols-2">
              @for (option of options(); track option.title) {
                <app-register-option-card
                  [option]="option"
                  [activeKey]="selectedAccountType()"
                  (selected)="selectedAccountType.set($event)"
                />
              }
            </div>
          } @else {
            <div class="mb-6">
              <button
                type="button"
                class="inline-flex items-center gap-2 text-sm font-medium text-[var(--app-blue)] transition hover:underline"
                (click)="selectedAccountType.set(null)"
              >
                <i class="pi pi-arrow-left text-xs"></i>
                Cambiar tipo de cuenta
              </button>
            </div>
          }

          @if (selectedAccountType() === 'adoptante') {
            <app-register-adopter-form />
          } @else if (selectedAccountType() === 'albergue') {
            <app-register-shelter-form />
          }

          <div class="mt-10 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
            ¿Ya tienes cuenta?
            <a routerLink="/iniciar-sesion" class="font-semibold text-[var(--app-blue)] hover:underline">
              Inicia sesión aquí
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class RegisterComponent {
  private readonly mockDataService = inject(MockDataService);

  protected readonly selectedAccountType = signal<'adoptante' | 'albergue' | null>(null);
  protected readonly options = computed(() => this.mockDataService.getRegistrationOptions());
  protected readonly visual = computed(() => this.mockDataService.getRegistrationVisual());
}
