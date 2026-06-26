import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { ValueItem } from '../../../core/models/value-item.model';

@Component({
  selector: 'app-about-values-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="space-y-10">
      <div class="mx-auto max-w-3xl text-center">
        <h2 class="text-3xl font-semibold tracking-tight text-slate-900">Nuestros Valores</h2>
        <p class="mt-3 text-sm leading-7 text-slate-500 sm:text-base">
          Los pilares que sostienen nuestra comunidad y guian cada adopcion.
        </p>
      </div>

      <div class="grid gap-6 md:grid-cols-3">
        @for (value of values(); track value.title) {
          <article [class]="cardClass(value.title)">
            <div [class]="iconClass(value.title)">
              <i [class]="value.icon"></i>
            </div>
            <h3 class="mt-6 text-xl font-semibold tracking-tight text-slate-900">{{ value.title }}</h3>
            <p class="mt-4 text-sm leading-7 text-slate-500">{{ value.description }}</p>
          </article>
        }
      </div>
    </section>
  `,
})
export class AboutValuesSectionComponent {
  readonly values = input.required<ValueItem[]>();

  protected cardClass(title: string): string {
    const base = 'rounded-2xl bg-white p-8 text-center shadow-sm';
    return title === 'Transparencia' ? `${base} ring-2 ring-[#10B981]` : base;
  }

  protected iconClass(title: string): string {
    if (title === 'Responsabilidad') {
      return 'mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-[var(--app-green)]';
    }

    if (title === 'Transparencia') {
      return 'mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-[var(--app-blue)]';
    }

    return 'mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-500';
  }
}
