import { inject } from "@angular/core";
import { ResolveFn } from "@angular/router";
import { DashboardServices } from "../../services/dashboard.services";




export const workResolve: ResolveFn<any> = () => {
    const service = inject(DashboardServices);
    return service.getWorkDataDashboard();
}