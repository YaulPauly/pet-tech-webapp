import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-register-visual-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="relative hidden h-full overflow-hidden lg:block">
      <div class="absolute inset-0 bg-gradient-to-br from-[#57d4bb] to-[#4aa8c7]"></div>
      <div
        class="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-multiply"
        [style.background-image]="'url(' + imageUrl() + ')'"
      ></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_45%)]"></div>

      <div class="relative flex h-full min-h-full flex-col justify-between p-10 text-white">
        <div class="space-y-6">
          <div class="inline-flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
            <span class="text-2xl">🐾</span>
            <span class="text-lg font-semibold tracking-tight">AdoptaTech</span>
          </div>

          <div class="max-w-md rounded-[2rem] bg-[#1b4332]/28 p-8 backdrop-blur-sm">
            <h2 class="text-5xl font-bold leading-[1.05] tracking-tight">{{ title() }}</h2>
            <p class="mt-6 text-xl leading-9 text-white/90">{{ description() }}</p>
          </div>
        </div>

        <div class="mx-auto flex h-72 w-72 flex-col items-center justify-center rounded-full border-2 border-[#1b8062]/55 text-center text-[#0d5d49]">
          <p class="text-6xl font-extrabold tracking-tight leading-none">{{ sealTitle() }}</p>
          <p class="mt-8 text-xl font-semibold tracking-[0.12em]">{{ sealSubtitle() }}</p>
        </div>
      </div>
    </section>
  `,
})
export class RegisterVisualPanelComponent {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly imageUrl = input.required<string>();
  readonly sealTitle = input.required<string>();
  readonly sealSubtitle = input.required<string>();
}
