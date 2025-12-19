import {Routes} from '@angular/router';
import {usersTableResolver} from './resolvers/users-table-resolver';

export const routes: Routes = [{
  path: '',
  redirectTo: 'users-table',
  pathMatch: 'full',
}, {
  path: 'users-table',
  loadComponent: () => import('./pages/users/users').then((m) => m.Users),
  resolve: {
    data: usersTableResolver
  }
}];
