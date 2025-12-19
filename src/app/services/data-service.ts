import { Injectable, signal } from '@angular/core';
import { MockData } from '../models/models';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  data = new BehaviorSubject<MockData | null>(null);
  isLoading = signal<boolean>(false);

  get positions() {
    return this.data.getValue()?.positions || [];
  }

  setData(data: MockData) {
    this.data.next(data);
  }

  setLoading(loading: boolean) {
    this.isLoading.set(loading);
  }
}
