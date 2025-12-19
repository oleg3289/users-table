export interface MockData {
  meta: Meta;
  levels: Level[];
  positions: Position[];
  tech: Tech[];
  employmentTypes: EmploymentType[];
  users: User[];
}

export interface Meta {
  generatedAt: string;
  count: number;
  currency: string;
  salaryPeriod: SalaryPeriod | string;
  locale: string;
}

export type SalaryPeriod = 'MONTH' | 'YEAR' | string;

export interface Level {
  id: string;
  name: string;
  code: string;
  rank: number;
}

export interface Position {
  id: string;
  name: string;
  code: string;
}

export interface Tech {
  id: string;
  name: string;
  code: string;
}

export interface EmploymentType {
  id: string;
  name: string;
  code: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  age?: number;
  address?: string;
  phone?: string;
  positionId: string;
  levelId: string;
  experienceYears: number;
  primaryTechId: string;
  secondaryTechIds: string[];
  salaryMonthly: number;
  employmentTypeId: string;
  isRemote: boolean;
  isActive: boolean;
}
