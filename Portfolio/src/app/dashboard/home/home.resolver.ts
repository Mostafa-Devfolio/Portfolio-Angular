import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { DashboardServices } from '../../services/dashboard.services';
import { forkJoin } from 'rxjs';


export const homeDashboardResolver: ResolveFn<any> = () => {
    const service = inject(DashboardServices);
    return service.getHomeDataDashboard();
}