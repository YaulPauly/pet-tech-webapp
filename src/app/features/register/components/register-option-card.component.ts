import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ButtonModule } from 'primeng/button';

import { RegistrationOption } from '../../../core/models/registration-option.model';

@Component({
  selector: 'app-register-option-card',
  imports: [ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article [class]="cardClass()">
      <div [class]="iconClass()">
        <i [class]="option().icon"></i>
      </div>

      <h3 class="mt-5 text-2xl font-semibold tracking-tight text-[var(--app-blue)]">
        {{ option().title }}
      </h3>
      <p class="mt-4 text-sm leading-7 text-slate-600">
        {{ option().description }}
      </p>

      <div class="mt-6 space-y-3">
        @for (highlight of option().highlights; track highlight) {
          <div class="flex items-start gap-3 text-sm text-slate-700">
            <i class="pi pi-check-circle mt-0.5 text-[var(--app-green)]"></i>
            <span>{{ highlight }}</span>
          </div>
        }
      </div>

      <p-button
        [label]="option().buttonLabel"
        [styleClass]="buttonClass()"
        (onClick)="selected.emit(option().key)"
      />
    </article>
  `,
})
export class RegisterOptionCardComponent {
  readonly option = input.required<RegistrationOption>();
  readonly activeKey = input<'adoptante' | 'albergue' | null>(null);
  readonly selected = output<'adoptante' | 'albergue'>();

  protected cardClass(): string {
    const base = 'rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/70 transition';
    return this.activeKey() === this.option().key
      ? `${base} ring-2 ring-[var(--app-green)]`
      : base;
  }

  protected iconClass(): string {
    return this.option().accent === 'green'
      ? 'flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-xl text-[var(--app-green)]'
      : 'flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-xl text-[var(--app-blue)]';
  }

  protected buttonClass(): string {
    return this.option().accent === 'green'
      ? 'mt-8 w-full rounded-full !border-[var(--app-green)] !bg-[var(--app-green)]'
      : 'mt-8 w-full rounded-full !border-[var(--app-blue)] !bg-[var(--app-blue)]';
  }
}
