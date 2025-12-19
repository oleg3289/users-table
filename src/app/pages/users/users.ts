import { Component, inject, input } from '@angular/core';
import { UsersTable } from '../../components/users-table/users-table';
import { MockData } from '../../models/models';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-users',
  imports: [UsersTable],
  template: ` <app-users-table [data]="data()" [isLoading]="dataService.isLoading()" /> `,
  standalone: true,
})
export class Users {
  data = input.required<MockData>();
  dataService = inject(DataService);
}
