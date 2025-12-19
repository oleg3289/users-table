import {Injectable} from '@angular/core';

@Injectable()
export class PaginationService<T> {
  paginateData(data: T[], pageIndex: number, pageSize: number): T[] {
    const startIndex = pageIndex * pageSize;
    const endIndex = startIndex + pageSize;
    return data.slice(startIndex, endIndex);
  }

  getFirstPage(data: T[], pageSize: number = 20): T[] {
    return data.slice(0, pageSize);
  }
}

