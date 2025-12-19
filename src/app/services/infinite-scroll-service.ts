import {Injectable, signal} from '@angular/core';

@Injectable()
export class InfiniteScrollService<T> {
  private readonly BATCH_SIZE = 20;
  private offset = 0;
  private isLoading = false;
  private allData: T[] = [];

  private displayedDataSignal = signal<T[]>([]);
  readonly displayedData = this.displayedDataSignal.asReadonly();

  get hasMore(): boolean {
    return this.offset < this.allData.length;
  }

  setData(data: T[]) {
    this.allData = data;
    this.reset();
    this.loadInitialBatch();
  }

  reset() {
    this.offset = 0;
    this.displayedDataSignal.set([]);
  }

  loadInitialBatch() {
    this.offset = 0;
    const initialBatch = this.allData.slice(0, this.BATCH_SIZE);
    this.offset = initialBatch.length;
    this.displayedDataSignal.set(initialBatch);
  }

  loadMoreData(): boolean {
    if (this.isLoading || !this.hasMore) {
      return false;
    }

    this.isLoading = true;

    const start = this.offset;
    const end = start + this.BATCH_SIZE;
    const newBatch = this.allData.slice(start, end);

    if (newBatch.length > 0) {
      const currentData = this.displayedDataSignal();
      this.displayedDataSignal.set([...currentData, ...newBatch]);
      this.offset = end;
    }

    this.isLoading = false;
    return newBatch.length > 0;
  }
}

