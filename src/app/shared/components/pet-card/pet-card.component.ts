import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';

import { Pet } from '../../../core/models/pet.model';

@Component({
  selector: 'app-pet-card',
  imports: [ButtonModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div class="relative">
        <img [src]="pet().imageUrl" [alt]="pet().name" class="h-48 w-full object-cover" />
        <span [class]="badgeClass()">
          {{ pet().gender }}
        </span>
      </div>

      <div class="space-y-4 p-4">
        <div class="space-y-1">
          <h3 class="text-xl font-semibold tracking-tight text-slate-900">{{ pet().name }}</h3>
          <div class="flex items-center justify-between gap-3 text-xs text-slate-500">
            <span>{{ pet().city }}</span>
            <span>{{ pet().age }}</span>
          </div>
        </div>

        <div class="flex items-center gap-2 text-xs text-slate-500">
          <i class="pi pi-map-marker text-[var(--app-blue)]"></i>
          <span>{{ pet().breed }}</span>
        </div>

        <div>
          <p-button
            [label]="buttonLabel()"
            [routerLink]="detailRoute()"
            styleClass="w-full rounded-full !border-[var(--app-green)] !bg-[var(--app-green)]"
          />
        </div>
      </div>
    </article>
  `,
})
export class PetCardComponent {
  readonly pet = input.required<Pet>();
  readonly detailRoute = input<string | readonly (string | number)[] | null>(null);
  readonly buttonLabel = input('Adoptar ahora');

  protected badgeClass(): string {
    return this.pet().gender === 'Hembra'
      ? 'absolute left-2 top-2 rounded-sm bg-[#10B981] px-2 py-0.5 text-[11px] font-semibold text-white'
      : 'absolute left-2 top-2 rounded-sm bg-[#3B82F6] px-2 py-0.5 text-[11px] font-semibold text-white';
  }
}
