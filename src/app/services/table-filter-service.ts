import {Injectable, signal} from '@angular/core';
import {TableUser} from '../components/users-table/models';

export interface FilterState {
  name: string;
  email: string;
  positions: string[] | null;
  levels: string[] | null;
  technologies: string[] | null;
  employmentTypes: string[] | null;
}

@Injectable()
export class TableFilterService {
  private filterState = signal<FilterState>({
    name: '',
    email: '',
    positions: null,
    levels: null,
    technologies: null,
    employmentTypes: null
  });

  updateNameFilter(value: string) {
    this.filterState.update(state => ({...state, name: value}));
  }

  updateEmailFilter(value: string) {
    this.filterState.update(state => ({...state, email: value}));
  }

  updatePositionFilter(values: string[]) {
    this.filterState.update(state => ({...state, positions: values}));
  }

  updateLevelFilter(values: string[]) {
    this.filterState.update(state => ({...state, levels: values}));
  }

  updateTechnologyFilter(values: string[]) {
    this.filterState.update(state => ({...state, technologies: values}));
  }

  updateEmploymentTypeFilter(values: string[]) {
    this.filterState.update(state => ({...state, employmentTypes: values}));
  }

  applyFilters(users: TableUser[]): TableUser[] {
    let filtered = users;
    const state = this.filterState();

    if (state.name.trim()) {
      const searchTerm = state.name.trim().toLowerCase();
      filtered = filtered.filter(user =>
        user.fullName.toLowerCase().includes(searchTerm) ||
        user.position?.toLowerCase().includes(searchTerm) ||
        user.level?.toLowerCase().includes(searchTerm)
      );
    }

    if (state.email.trim()) {
      const searchTerm = state.email.trim().toLowerCase();
      filtered = filtered.filter(user =>
        user.email.toLowerCase().includes(searchTerm)
      );
    }

    filtered = this.applyMultiselectFilter(
      filtered,
      state.positions,
      user => user.position
    );

    filtered = this.applyMultiselectFilter(
      filtered,
      state.levels,
      user => user.level
    );

    if (state.technologies !== null && state.technologies.length > 0) {
      filtered = filtered.filter(user =>
        state.technologies!.includes(user.primaryTechnology || '') ||
        state.technologies!.some(tech =>
          user.secondaryTechnology?.includes(tech)
        )
      );
    }

    filtered = this.applyMultiselectFilter(
      filtered,
      state.employmentTypes,
      user => user.employmentType
    );

    return filtered;
  }

  private applyMultiselectFilter(
    users: TableUser[],
    filterValues: string[] | null,
    accessor: (user: TableUser) => string | undefined
  ): TableUser[] {
    if (filterValues === null || filterValues.length === 0) {
      return users;
    }

    return users.filter(user => {
      const value = accessor(user);
      return value && filterValues.includes(value);
    });
  }
}

