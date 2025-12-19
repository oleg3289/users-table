import {Injectable} from '@angular/core';
import {MockData, User} from '../../models/models';
import {TableUser} from './models';

@Injectable({
  providedIn: 'root',
})
export class UsersTableService {
  getTableUsers(data: MockData): TableUser[] {
    return data.users.map((user) => {
      return {
        fullName: `${user.firstName} ${user.lastName}`,
        email: user.email,
        position: this.getPosition(data, user),
        level: this.getLevel(data, user),
        primaryTechnology: this.getTech(data, user),
        secondaryTechnology: this.getSecondaryTech(data, user),
        employmentType: this.getEmploymentType(data, user),
        age: user.age || 0,
        monthlySalaryEur: user.salaryMonthly,
      }
    })
  }

  getPosition(data: MockData, user: User): string | undefined {
    return data.positions?.find(position => position.id === user.positionId)?.name;
  }

  getLevel(data: MockData, user: User): string | undefined {
    return data.levels.find(level => level.id === user.levelId)?.name;
  }

  getTech(data: MockData, user: User): string | undefined {
    return data.tech.find(tech => tech.id === user.primaryTechId)?.name;
  }

  getSecondaryTech(data: MockData, user: User) {
    const secondaryTechNames = data.tech
      .filter(tech => user.secondaryTechIds.includes(tech.id))
      .map(tech => tech.name);
    return secondaryTechNames.join(', ');
  }

  getEmploymentType(data: MockData, user: User): string | undefined {
    return data.employmentTypes.find(type => type.id === user.employmentTypeId)?.name;
  }

  getOptions<T extends { name: string }>(
    data: MockData | null,
    accessor: (data: MockData) => T[]
  ): string[] {
    if (!data) return [];
    return accessor(data).map(item => item.name).sort();
  }
}
