import {
  Component,
  DestroyRef,
  effect,
  ElementRef,
  forwardRef,
  inject,
  input,
  untracked,
  viewChild
} from '@angular/core';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule} from '@angular/forms';
import {debounceTime, fromEvent} from 'rxjs';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-filter',
  imports: [
    MatFormField,
    MatLabel,
    MatInput,
    FormsModule,
    ReactiveFormsModule,
  ],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => Filter),
    multi: true
  }],
  templateUrl: './filter.html',
  styleUrl: './filter.scss',
})
export class Filter implements ControlValueAccessor {
  inputValue = '';
  title = input.required<string>();

  searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  private destroyRef = inject(DestroyRef);

  constructor() {
    effect(() => {
      const inputElement = this.searchInput()?.nativeElement;

      untracked(() => {
        if (inputElement) {
          fromEvent(inputElement, 'input')
            .pipe(
              debounceTime(300),
              takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(() => {
              this.onChange(this.inputValue);
              this.onTouched();
            });
        }
      })
    });
  }

  writeValue(value: string): void {
    this.inputValue = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
  }

  private onChange: (value: string) => void = () => {
  };

  private onTouched: () => void = () => {
  };
}
