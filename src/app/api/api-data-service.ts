import { inject, Injectable } from '@angular/core';
import { MockData } from '../models/models';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiDataService {
  httpClient = inject(HttpClient);

  getData() {
    return this.httpClient.get<MockData>('./mock_data.json').pipe(
      catchError(() => {
        console.log('getData error');
        throw new Error('Failed to fetch data');
      })
    );
  }
}
