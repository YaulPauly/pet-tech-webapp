import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-search-bar',
  imports: [InputTextModule, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="containerClass()">
      <label class="relative flex flex-1 items-center">
        <input
          #searchInput
          pInputText
          [value]="query()"
          [placeholder]="placeholder()"
          [class]="inputClass()"
          (input)="queryChange.emit(searchInput.value)"
          (keyup.enter)="search.emit(searchInput.value)"
        />
      </label>

      <p-button
        [label]="buttonLabel()"
        [styleClass]="buttonClass()"
        (onClick)="search.emit(searchInput.value)"
      />
    </div>
  `,
})
export class SearchBarComponent {
  readonly placeholder = input('Busca por nombre, distrito o personalidad');
  readonly buttonLabel = input('Buscar');
  readonly query = input('');
  readonly theme = input<'surface' | 'hero'>('surface');

  readonly queryChange = output<string>();
  readonly search = output<string>();

  protected containerClass(): string {
    if (this.theme() === 'hero') {
      return 'flex items-center rounded-full bg-white p-2 shadow-sm';
    }

    return 'flex flex-col gap-3 rounded-full border border-slate-200 bg-white p-3 shadow-sm md:flex-row md:items-center';
  }

  protected inputClass(): string {
    if (this.theme() === 'hero') {
      return 'w-full rounded-full !border-0 !bg-white py-3 pl-5 pr-4 text-sm !text-slate-700 !shadow-none placeholder:!text-slate-400';
    }

    return 'w-full rounded-full !border-0 !bg-slate-50 py-3 pl-5 pr-4 text-sm !text-slate-700 !shadow-none placeholder:!text-slate-400';
  }

  protected buttonClass(): string {
    return 'w-full rounded-full !border-[var(--app-green)] !bg-[var(--app-green)] md:w-auto';
  }
}
