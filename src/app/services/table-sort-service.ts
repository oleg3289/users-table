import {Injectable} from '@angular/core';
import {Sort} from '@angular/material/sort';

@Injectable()
export class TableSortService<T> {
  sortData(data: T[], sortState: Sort): T[] {
    if (!sortState.active || sortState.direction === '') {
      return data;
    }

    return [...data].sort((a, b) => {
      const isAsc = sortState.direction === 'asc';
      const column = sortState.active as keyof T;

      const aValue = a[column];
      const bValue = b[column];

      if (aValue === null || aValue === undefined) return 1;
      if (bValue === null || bValue === undefined) return -1;

      let comparison = 0;
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        comparison = aValue.localeCompare(bValue);
      } else if (typeof aValue === 'number' && typeof bValue === 'number') {
        comparison = aValue - bValue;
      }

      return isAsc ? comparison : -comparison;
    });
  }
}

