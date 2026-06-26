import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { AboutHero } from '../../../core/models/about-page.model';

@Component({
  selector: 'app-about-hero-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="relative overflow-hidden rounded-b-[2rem] bg-slate-900 text-white shadow-sm">
      <div
        class="absolute inset-0 bg-cover bg-center"
        [style.background-image]="'url(' + hero().imageUrl + ')'"
      ></div>
      <div class="absolute inset-0 bg-black/55"></div>

      <div class="relative mx-auto flex min-h-[30rem] max-w-6xl items-center px-4 py-20 text-center sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl">
          <span class="inline-flex rounded-full bg-white/18 px-4 py-2 text-sm font-medium backdrop-blur">
            {{ hero().badge }}
          </span>
          <h1 class="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem]">
            {{ hero().title }}
          </h1>
          <p class="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/85 sm:text-lg">
            {{ hero().subtitle }}
          </p>
        </div>
      </div>

    </section>
  `,
})
export class AboutHeroSectionComponent {
  readonly hero = input.required<AboutHero>();
}
