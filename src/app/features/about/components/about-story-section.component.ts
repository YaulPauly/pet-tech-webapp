import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ButtonModule } from 'primeng/button';

import { AboutStory } from '../../../core/models/about-page.model';

@Component({
  selector: 'app-about-story-section',
  imports: [ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <div class="space-y-6">
        <div class="flex items-center gap-3">
          <span class="h-0.5 w-10 bg-[var(--app-green)]"></span>
          <h2 class="text-3xl font-semibold tracking-tight text-slate-900">{{ story().title }}</h2>
        </div>

        <div class="space-y-5 text-sm leading-7 text-slate-600 sm:text-base">
          @for (paragraph of story().paragraphs; track paragraph) {
            <p>{{ paragraph }}</p>
          }
        </div>

        <p-button
          [label]="story().ctaLabel"
          icon="pi pi-arrow-right"
          iconPos="right"
          severity="secondary"
          [outlined]="true"
          styleClass="rounded-full !border-[var(--app-green)] !text-[var(--app-green)]"
        />
      </div>

      <div class="overflow-hidden rounded-2xl bg-white p-3 shadow-lg shadow-slate-200/60">
        <img
          [src]="story().imageUrl"
          [alt]="story().title"
          class="h-full min-h-[18rem] w-full rounded-xl object-cover"
        />
      </div>
    </section>
  `,
})
export class AboutStorySectionComponent {
  readonly story = input.required<AboutStory>();
}
