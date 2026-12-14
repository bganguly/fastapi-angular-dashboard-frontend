import {
  Component,
  Input,
  Output,
  EventEmitter,
  signal,
  computed,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ComboOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-multi-select-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fieldset class="space-y-2">
      <legend class="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-500">
        {{ legend }}
      </legend>

      <div *ngIf="selected.length > 0" class="flex flex-wrap gap-1.5">
        <span
          *ngFor="let v of selected"
          class="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
        >
          {{ labelFor(v) }}
          <button
            type="button"
            (click)="toggled.emit(v)"
            [attr.aria-label]="'Remove ' + labelFor(v)"
            class="text-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-200"
          >
            ×
          </button>
        </span>
      </div>

      <div class="relative">
        <input
          type="search"
          [value]="query()"
          (input)="onInput($event)"
          (focus)="open.set(true)"
          (blur)="onBlur()"
          [placeholder]="placeholder"
          role="combobox"
          [attr.aria-expanded]="open()"
          [attr.aria-label]="'Filter ' + legend + ' options'"
          class="w-full rounded-md border border-gray-300 bg-white px-2 py-1.5 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
        />

        <div
          *ngIf="open()"
          role="listbox"
          class="absolute z-20 mt-1 max-h-48 w-full overflow-y-auto rounded-md border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-600 dark:bg-gray-800"
        >
          <p *ngIf="options.length === 0" class="px-2 py-1 text-xs text-gray-400">
            {{ emptyText || 'No options.' }}
          </p>
          <p
            *ngIf="options.length > 0 && filtered().length === 0"
            class="px-2 py-1 text-xs text-gray-400"
          >
            No matches.
          </p>
          <button
            *ngFor="let opt of filtered()"
            type="button"
            role="option"
            [attr.aria-selected]="selected.includes(opt.value)"
            (mousedown)="$event.preventDefault()"
            (click)="toggled.emit(opt.value)"
            class="flex w-full items-center justify-between px-2 py-1 text-left text-sm"
            [class.bg-indigo-50]="selected.includes(opt.value)"
            [class.text-indigo-700]="selected.includes(opt.value)"
            [class.dark:bg-indigo-950]="selected.includes(opt.value)"
            [class.dark:text-indigo-300]="selected.includes(opt.value)"
            [class.text-gray-700]="!selected.includes(opt.value)"
            [class.hover:bg-gray-100]="!selected.includes(opt.value)"
            [class.dark:text-gray-200]="!selected.includes(opt.value)"
            [class.dark:hover:bg-gray-800]="!selected.includes(opt.value)"
          >
            <span>{{ opt.label }}</span>
            <span *ngIf="selected.includes(opt.value)" aria-hidden>✓</span>
          </button>
        </div>
      </div>
    </fieldset>
  `,
})
export class MultiSelectFilterComponent {
  @Input() legend = '';
  @Input() options: ComboOption[] = [];
  @Input() selected: string[] = [];
  @Input() placeholder = 'Search…';
  @Input() emptyText?: string;
  @Output() toggled = new EventEmitter<string>();

  readonly query = signal('');
  readonly open = signal(false);

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const matches = q
      ? this.options.filter(
          (o) => o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q),
        )
      : this.options;
    return [...matches].sort((a, b) =>
      a.label.localeCompare(b.label, undefined, { sensitivity: 'base' }),
    );
  });

  labelFor(v: string): string {
    return this.options.find((o) => o.value === v)?.label ?? v;
  }

  onInput(e: Event): void {
    this.query.set((e.target as HTMLInputElement).value);
    this.open.set(true);
  }

  onBlur(): void {
    this.open.set(false);
  }
}
