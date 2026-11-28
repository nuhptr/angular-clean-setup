import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';

import { DashboardSnapshot } from './dashboard.entity';

export interface DashboardRepository {
  getSnapshot(): Observable<DashboardSnapshot>;
}

export const DASHBOARD_REPOSITORY = new InjectionToken<DashboardRepository>(
  'DASHBOARD_REPOSITORY',
);
