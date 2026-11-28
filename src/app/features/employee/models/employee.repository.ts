import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';

import { CreateEmployeeInput, Employee } from './employee.entity';

/** Abstraksi akses data — ViewModel bergantung pada ini, bukan implementasi. */
export interface EmployeeRepository {
  list(): Observable<readonly Employee[]>;
  create(input: CreateEmployeeInput): Observable<Employee>;
  remove(id: string): Observable<void>;
}

export const EMPLOYEE_REPOSITORY = new InjectionToken<EmployeeRepository>(
  'EMPLOYEE_REPOSITORY',
);
