import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { DashboardServices } from '../../services/dashboard.services';



export const serviceResolve: ResolveFn<any> = () => {
    const service = inject(DashboardServices);
    return service.getServicesDataDashboard();
}