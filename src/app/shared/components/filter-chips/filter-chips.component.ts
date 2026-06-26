import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-filter-chips',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-wrap gap-2">
      @for (option of options(); track option) {
        <button
          type="button"
          [class]="chipClass(option)"
          (click)="selectedChange.emit(option)"
        >
          <span>{{ chipIcon(option) }}</span>
          <span>{{ option }}</span>
        </button>
      }
    </div>
  `,
})
export class FilterChipsComponent {
  readonly options = input<string[]>([]);
  readonly selected = input('Todos');
  readonly theme = input<'surface' | 'hero'>('surface');
  readonly selectedChange = output<string>();

  protected chipClass(option: string): string {
    const isSelected = this.selected() === option;

    if (this.theme() === 'hero') {
      return isSelected
        ? 'inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[var(--app-blue)] shadow-sm'
        : 'inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20';
    }

    return isSelected
      ? 'inline-flex items-center gap-2 rounded-full bg-[var(--app-blue)] px-4 py-2 text-sm font-medium text-white shadow-sm'
      : 'inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900';
  }

  protected chipIcon(option: string): string {
    if (option === 'Perros') {
      return '🐶';
    }

    if (option === 'Gatos') {
      return '🐱';
    }

    return '🐾';
  }
}
