import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';

import { AboutCta } from '../../../core/models/about-page.model';

@Component({
  selector: 'app-about-cta-section',
  imports: [RouterLink, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="bg-white px-6 py-20 text-center sm:px-10">
      <div class="mx-auto max-w-3xl">
        <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-2xl text-[var(--app-green)]">
          <i class="pi pi-heart"></i>
        </div>
        <h2 class="mt-8 text-4xl font-semibold tracking-tight text-slate-900">
          {{ cta().title }}
        </h2>
        <p class="mt-5 text-sm leading-8 text-slate-500 underline decoration-slate-400 sm:text-base">
          {{ cta().description }}
        </p>
        <p-button
          [label]="cta().buttonLabel"
          [routerLink]="cta().buttonRoute"
          icon="pi pi-arrow-right"
          iconPos="right"
          styleClass="mt-8 rounded-full !border-[var(--app-green)] !bg-[var(--app-green)]"
        />
      </div>
    </section>
  `,
})
export class AboutCtaSectionComponent {
  readonly cta = input.required<AboutCta>();
}
