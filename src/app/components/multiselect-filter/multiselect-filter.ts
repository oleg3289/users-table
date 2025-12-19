import {Component, forwardRef, input, OnInit} from '@angular/core';
import {MatFormField, MatLabel} from '@angular/material/input';
import {MatSelect, MatSelectTrigger} from '@angular/material/select';
import {MatOption} from '@angular/material/core';
import {ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR} from '@angular/forms';

@Component({
  selector: 'app-multiselect-filter',
  standalone: true,
  imports: [
    MatFormField,
    MatLabel,
    MatSelect,
    MatSelectTrigger,
    MatOption,
    FormsModule
  ],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => MultiselectFilter),
    multi: true
  }],
  templateUrl: './multiselect-filter.html',
  styles: [`
    .filter-field {
      width: 200px;
    }
  `]
})
export class MultiselectFilter implements OnInit, ControlValueAccessor {
  label = input.required<string>();
  options = input.required<string[]>();

  selectedValues: string[] = [];

  ngOnInit() {
  }

  onSelectionChange() {
    this.onChange(this.selectedValues);
    this.onTouched();
  }

  getSelectionText(): string {
    const count = this.selectedValues.length;
    if (count === 0) {
      return 'None selected';
    }
    if (count === this.options().length) {
      return 'All selected';
    }
    return `${count} selected`;
  }

  writeValue(value: string[]): void {
    this.selectedValues = value || [];
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
  }

  private onChange: (value: string[]) => void = () => {
  };

  private onTouched: () => void = () => {
  };
}
