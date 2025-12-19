import {beforeEach, describe, expect, it} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {TableFilterService} from './table-filter-service';
import {TableUser} from '../components/users-table/models';

describe('TableFilterService', () => {
  let service: TableFilterService;
  let mockUsers: TableUser[];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TableFilterService]
    });
    service = TestBed.inject(TableFilterService);

    mockUsers = [
      {
        fullName: 'John Doe',
        email: 'john.doe@example.com',
        position: 'Angular Developer',
        level: 'Senior',
        primaryTechnology: 'Angular',
        secondaryTechnology: 'TypeScript, RxJS',
        employmentType: 'Full-time',
        age: 30,
        monthlySalaryEur: 5000
      },
      {
        fullName: 'Jane Smith',
        email: 'jane.smith@example.com',
        position: 'React Developer',
        level: 'Middle',
        primaryTechnology: 'React',
        secondaryTechnology: 'JavaScript, Redux',
        employmentType: 'Full-time',
        age: 28,
        monthlySalaryEur: 4500
      },
      {
        fullName: 'Bob Johnson',
        email: 'bob.johnson@example.com',
        position: 'Backend Developer',
        level: 'Junior',
        primaryTechnology: 'Java',
        secondaryTechnology: 'Spring',
        employmentType: 'Part-time',
        age: 25,
        monthlySalaryEur: 3000
      }
    ];
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return all users when no filters are applied', () => {
    const result = service.applyFilters(mockUsers);
    expect(result).toEqual(mockUsers);
  });

  describe('Text Filters', () => {
    it('should filter by name (case insensitive, partial match)', () => {
      service.updateNameFilter('john');
      const result = service.applyFilters(mockUsers);
      expect(result.length).toBe(2);
    });

    it('should filter by email with whitespace trimming', () => {
      service.updateEmailFilter('  jane  ');
      const result = service.applyFilters(mockUsers);
      expect(result.length).toBe(1);
      expect(result[0].email).toBe('jane.smith@example.com');
    });

    it('should return all users when filter is empty', () => {
      service.updateNameFilter('');
      expect(service.applyFilters(mockUsers).length).toBe(3);
    });
  });

  describe('Multiselect Filters', () => {
    it('should filter by single position', () => {
      service.updatePositionFilter(['Angular Developer']);
      const result = service.applyFilters(mockUsers);
      expect(result.length).toBe(1);
      expect(result[0].position).toBe('Angular Developer');
    });

    it('should filter by multiple positions', () => {
      service.updatePositionFilter(['Angular Developer', 'React Developer']);
      expect(service.applyFilters(mockUsers).length).toBe(2);
    });

    it('should return all users when filter is empty array', () => {
      service.updatePositionFilter([]);
      expect(service.applyFilters(mockUsers).length).toBe(3);
    });

    it('should filter by level', () => {
      service.updateLevelFilter(['Senior', 'Middle']);
      expect(service.applyFilters(mockUsers).length).toBe(2);
    });

    it('should filter by primary and secondary technology', () => {
      service.updateTechnologyFilter(['TypeScript']);
      expect(service.applyFilters(mockUsers).length).toBe(1);
    });

    it('should filter by employment type', () => {
      service.updateEmploymentTypeFilter(['Full-time']);
      expect(service.applyFilters(mockUsers).length).toBe(2);
    });
  });

  describe('Combined Filters', () => {
    it('should apply multiple filters together', () => {
      service.updateNameFilter('john');
      service.updatePositionFilter(['Angular Developer']);
      const result = service.applyFilters(mockUsers);
      expect(result.length).toBe(1);
      expect(result[0].fullName).toBe('John Doe');
    });

    it('should return empty when filters do not match', () => {
      service.updatePositionFilter(['Angular Developer']);
      service.updateLevelFilter(['Junior']);
      expect(service.applyFilters(mockUsers).length).toBe(0);
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty user array', () => {
      expect(service.applyFilters([])).toEqual([]);
    });

    it('should handle users with undefined properties', () => {
      const usersWithUndefined: TableUser[] = [{
        fullName: 'Test',
        email: 'test@example.com',
        position: undefined,
        level: undefined,
        primaryTechnology: undefined,
        secondaryTechnology: undefined,
        employmentType: undefined,
        age: 30,
        monthlySalaryEur: 5000
      }];
      service.updatePositionFilter(['Developer']);
      expect(service.applyFilters(usersWithUndefined).length).toBe(0);
    });
  });

  describe('State Management', () => {
    it('should allow clearing filters', () => {
      service.updatePositionFilter(['Angular Developer']);
      expect(service.applyFilters(mockUsers).length).toBe(1);

      service.updatePositionFilter([]);
      expect(service.applyFilters(mockUsers).length).toBe(3);
    });

    it('should maintain independent filter states', () => {
      service.updateNameFilter('john');
      service.updatePositionFilter(['Angular Developer']);
      service.updateNameFilter('');

      const result = service.applyFilters(mockUsers);
      expect(result.length).toBe(1);
      expect(result[0].position).toBe('Angular Developer');
    });
  });
});

