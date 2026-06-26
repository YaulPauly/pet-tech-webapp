import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';

import { MockDataService } from '../../core/services/mock-data.service';
import { AboutCtaSectionComponent } from './components/about-cta-section.component';
import { AboutHeroSectionComponent } from './components/about-hero-section.component';
import { AboutStatsSectionComponent } from './components/about-stats-section.component';
import { AboutStorySectionComponent } from './components/about-story-section.component';
import { AboutValuesSectionComponent } from './components/about-values-section.component';

@Component({
  selector: 'app-about',
  imports: [
    AboutHeroSectionComponent,
    AboutStorySectionComponent,
    AboutValuesSectionComponent,
    AboutStatsSectionComponent,
    AboutCtaSectionComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-about-hero-section [hero]="hero()" />

    <section class="px-4 py-10 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-6xl space-y-16">
        <app-about-story-section [story]="story()" />
        <app-about-values-section [values]="values()" />
      </div>
    </section>

    <app-about-stats-section [stats]="stats()" />

    <section class="px-4 pb-10 pt-0 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-6xl">
        <app-about-cta-section [cta]="cta()" />
      </div>
    </section>
  `,
})
export class AboutComponent {
  private readonly mockDataService = inject(MockDataService);

  protected readonly hero = computed(() => this.mockDataService.getAboutHero());
  protected readonly story = computed(() => this.mockDataService.getAboutStory());
  protected readonly values = computed(() => this.mockDataService.getAboutValues());
  protected readonly stats = computed(() => this.mockDataService.getAboutStats());
  protected readonly cta = computed(() => this.mockDataService.getAboutCta());
}
