import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';

import { MockDataService } from '../../core/services/mock-data.service';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="bg-[#0F172A]">
      <div class="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 text-sm text-slate-400 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div class="flex items-center gap-3">
          <div class="text-lg text-white">🐾</div>
          <div class="flex items-center gap-2">
            <p class="font-semibold tracking-tight text-white">AdoptaTech</p>
            <p>© 2024 AdoptaTech. Construyendo familias responsables.</p>
          </div>
        </div>

        <nav class="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
          @for (link of footerLinks(); track link.label) {
            <a [href]="link.href" class="transition hover:text-white">{{ link.label }}</a>
          }
        </nav>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  private readonly mockDataService = inject(MockDataService);

  protected readonly footerLinks = computed(() => this.mockDataService.getFooterLinks());
}
