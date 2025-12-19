import { ResolveFn } from '@angular/router';
import { ApiDataService } from '../api/api-data-service';
import { inject } from '@angular/core';
import { MockData } from '../models/models';
import { finalize, tap } from 'rxjs';
import { DataService } from '../services/data-service';

export const usersTableResolver: ResolveFn<MockData> = (route, state) => {
  const apiDataService = inject(ApiDataService);
  const dataService = inject(DataService);
  dataService.setLoading(true);
  return apiDataService.getData().pipe(
    tap(data => dataService.setData(data)),
    finalize(() => dataService.setLoading(false))
  );
};
