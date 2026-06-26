import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';

import { Shelter } from '../../../core/models/shelter.model';

@Component({
  selector: 'app-shelter-card',
  imports: [ButtonModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div class="relative">
        <img [src]="shelter().imageUrl" [alt]="shelter().name" class="h-48 w-full object-cover" />
        @if (showAvailability()) {
          <span class="absolute right-3 top-3 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
            {{ shelter().petsAvailable }} disponibles
          </span>
        }
      </div>

      <div class="space-y-4 p-5">
        <div class="flex items-start justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h3 class="text-xl font-semibold tracking-tight text-slate-900">{{ shelter().name }}</h3>
              @if (shelter().verified) {
                <i class="pi pi-verified text-emerald-600"></i>
              }
            </div>
            <p class="mt-1 text-sm text-slate-500">{{ shelter().city }}, {{ shelter().department }}</p>
          </div>
        </div>

        <p class="text-sm leading-6 text-slate-600">{{ shelter().description }}</p>

        <div class="flex items-center gap-2 text-xs text-slate-500">
          <i class="pi pi-map-marker text-[var(--app-blue)]"></i>
          <span>{{ shelter().district }}</span>
        </div>

        <div>
          <p-button
            [label]="buttonLabel()"
            icon="pi pi-arrow-right"
            iconPos="right"
            severity="secondary"
            [outlined]="true"
            [routerLink]="detailRoute()"
            styleClass="w-full rounded-full"
          />
        </div>
      </div>
    </article>
  `,
})
export class ShelterCardComponent {
  readonly shelter = input.required<Shelter>();
  readonly detailRoute = input<string | readonly (string | number)[] | null>(null);
  readonly buttonLabel = input('Ver perfil completo');
  readonly showAvailability = input(true);
}
