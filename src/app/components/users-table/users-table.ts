import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  untracked,
  viewChild
} from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable
} from '@angular/material/table';
import { FiltersForm, PaginationMode, TableUser } from './models';
import { Filter } from '../filter/filter';
import { UsersTableService } from './users-table-service';
import { MockData } from '../../models/models';
import { TableFilterService } from '../../services/table-filter-service';
import { TableSortService } from '../../services/table-sort-service';
import { InfiniteScrollService } from '../../services/infinite-scroll-service';
import { PaginationService } from '../../services/pagination-service';
import { MatSort, MatSortHeader, Sort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { MultiselectFilter } from '../multiselect-filter/multiselect-filter';

@Component({
  selector: 'app-users-table',
  imports: [
    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    MatHeaderCellDef,
    MatCellDef,
    MatHeaderRow,
    MatRow,
    MatHeaderRowDef,
    MatRowDef,
    Filter,
    MultiselectFilter,
    MatSort,
    MatSortHeader,
    MatPaginator,
    ReactiveFormsModule
  ],
  templateUrl: './users-table.html',
  styleUrl: './users-table.scss',
  providers: [TableFilterService, TableSortService, InfiniteScrollService, PaginationService],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersTable {
  readonly displayedColumns = ['fullName', 'email', 'position', 'level', 'primaryTechnology', 'secondaryTechnology', 'employmentType', 'age', 'monthlySalaryEur'];
  readonly PaginationMode = PaginationMode;

  data = input.required<MockData>();
  isLoading = input<boolean>(false);

  paginator = viewChild<MatPaginator>(MatPaginator);
  tableContainer = viewChild<ElementRef<HTMLDivElement>>('tableContainer');
  sentinel = viewChild<ElementRef<HTMLDivElement>>('sentinel');

  filtersForm!: FormGroup<FiltersForm>;
  allProcessedData: TableUser[] = [];

  paginationMode = signal<PaginationMode>(PaginationMode.CLASSIC);

  private readonly fb = inject(FormBuilder);
  private readonly usersTableService = inject(UsersTableService);

  users = computed(() => {
    const currentData = this.data();
    return currentData ? this.usersTableService.getTableUsers(currentData) : [];
  });
  positionOptions = computed(() =>
    this.usersTableService.getOptions(this.data(), data => data.positions)
  );
  levelOptions = computed(() =>
    this.usersTableService.getOptions(this.data(), data => data.levels)
  );
  technologyOptions = computed(() =>
    this.usersTableService.getOptions(this.data(), data => data.tech)
  );
  employmentTypeOptions = computed(() =>
    this.usersTableService.getOptions(this.data(), data => data.employmentTypes)
  );

  private readonly tableFilterService = inject(TableFilterService);
  private readonly tableSortService = inject(TableSortService<TableUser>);
  private readonly infiniteScrollService = inject(InfiniteScrollService<TableUser>);
  private readonly paginationService = inject(PaginationService<TableUser>);
  private paginatedData = signal<TableUser[]>([]);
  filteredUsers = computed(() => {
    const mode = this.paginationMode();
    if (mode === PaginationMode.INFINITE) {
      return this.infiniteScrollService.displayedData();
    } else {
      return this.paginatedData();
    }
  });
  private currentSort: Sort = {active: '', direction: ''};

  constructor() {
    this.initFiltersForm();

    effect(() => {
      this.users();
      untracked(() => {
        this.applyFiltersAndSort();
      })
    });

    this.initSentinel();

    afterNextRender(() => {
      if (this.allProcessedData.length > 0) {
        this.updateDisplayedData();
      }
    });
  }

  onSortChange(sortState: Sort): void {
    this.currentSort = sortState;
    this.applyFiltersAndSort();
  }

  onPageChange(): void {
    this.updateDisplayedData();

    const container = this.tableContainer()?.nativeElement;
    if (container) {
      container.scrollTop = 0;
    }
  }

  onModeToggle(mode: PaginationMode): void {
    this.paginationMode.set(mode);
    this.infiniteScrollService.reset();
    const paginatorInstance = this.paginator();
    if (paginatorInstance) {
      paginatorInstance.pageIndex = 0;
    }
    this.updateDisplayedData();
  }

  clearAllFilters(): void {
    this.filtersForm.reset({
      name: '',
      email: '',
      positions: [],
      levels: [],
      technologies: [],
      employmentTypes: []
    });
  }

  private initFiltersForm(): void {
    this.filtersForm = this.fb.group<FiltersForm>({
      name: this.fb.control(''),
      email: this.fb.control(''),
      positions: this.fb.control([]),
      levels: this.fb.control([]),
      technologies: this.fb.control([]),
      employmentTypes: this.fb.control([])
    });

    this.filtersForm.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((values) => {
        this.tableFilterService.updateNameFilter(values.name || '');
        this.tableFilterService.updateEmailFilter(values.email || '');
        this.tableFilterService.updatePositionFilter(values.positions || []);
        this.tableFilterService.updateLevelFilter(values.levels || []);
        this.tableFilterService.updateTechnologyFilter(values.technologies || []);
        this.tableFilterService.updateEmploymentTypeFilter(values.employmentTypes || []);
        this.applyFiltersAndSort();
      });
  }

  private initSentinel(): void {
    effect((onCleanup) => {
      const sentinelElement = this.sentinel()?.nativeElement;
      const containerElement = this.tableContainer()?.nativeElement;
      const mode = this.paginationMode();

      untracked(() => {
        if (sentinelElement && containerElement && mode === PaginationMode.INFINITE) {
          const observer = new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (entry.isIntersecting && this.infiniteScrollService.hasMore) {
                this.infiniteScrollService.loadMoreData();
              }
            },
            {
              root: containerElement,
              rootMargin: '0px 0px 200px 0px',
              threshold: 0
            }
          );

          observer.observe(sentinelElement);

          onCleanup(() => {
            observer.disconnect();
          });
        }
      })
    });
  }

  private applyFiltersAndSort(): void {
    let processed = this.tableFilterService.applyFilters(this.users());
    processed = this.tableSortService.sortData(processed, this.currentSort);
    this.allProcessedData = processed;

    this.infiniteScrollService.reset();
    const paginatorInstance = this.paginator();
    if (paginatorInstance) {
      paginatorInstance.pageIndex = 0;
    }

    const container = this.tableContainer()?.nativeElement;
    if (container) {
      container.scrollTop = 0;
    }

    this.updateDisplayedData();
  }

  private updateDisplayedData(): void {
    const mode = this.paginationMode();

    if (mode === PaginationMode.INFINITE) {
      this.infiniteScrollService.setData(this.allProcessedData);
    } else {
      const paginatorInstance = this.paginator();

      if (!paginatorInstance) {
        const firstPage = this.paginationService.getFirstPage(this.allProcessedData);
        this.paginatedData.set(firstPage);
        return;
      }

      const paginatedDataSlice = this.paginationService.paginateData(
        this.allProcessedData,
        paginatorInstance.pageIndex,
        paginatorInstance.pageSize
      );
      this.paginatedData.set(paginatedDataSlice);
    }
  }
}
