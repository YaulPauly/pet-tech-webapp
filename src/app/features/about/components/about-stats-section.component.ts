import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { StatItem } from '../../../core/models/stat-item.model';

@Component({
  selector: 'app-about-stats-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="bg-[var(--app-blue)] px-6 py-10 text-white shadow-sm sm:px-10">
      <div class="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 xl:grid-cols-4">
        @for (stat of stats(); track stat.label; let last = $last) {
          <div [class]="itemClass(last)">
            <p class="text-5xl font-extrabold tracking-tight text-[#6af4bf]">{{ stat.value }}</p>
            <p class="text-base font-semibold text-white">{{ stat.label }}</p>
            <p class="text-sm text-white/70">{{ stat.description }}</p>
          </div>
        }
      </div>
    </section>
  `,
})
export class AboutStatsSectionComponent {
  readonly stats = input.required<StatItem[]>();

  protected itemClass(last: boolean): string {
    return last
      ? 'space-y-2 text-center'
      : 'space-y-2 text-center xl:border-r xl:border-white/15 xl:pr-8';
  }
}
