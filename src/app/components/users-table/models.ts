import {FormControl} from '@angular/forms';

export interface TableUser {
  fullName: string;
  email: string;
  position: string | undefined;
  level: string | undefined;
  primaryTechnology: string | undefined;
  secondaryTechnology?: string | undefined;
  employmentType: string | undefined;
  age: number;
  monthlySalaryEur?: number;
}

export interface FiltersForm {
  name: FormControl<string | null>;
  email: FormControl<string | null>;
  positions: FormControl<string[] | null>;
  levels: FormControl<string[] | null>;
  technologies: FormControl<string[] | null>;
  employmentTypes: FormControl<string[] | null>;
}

export enum PaginationMode {
  CLASSIC = 'classic',
  INFINITE = 'infinite'
}
