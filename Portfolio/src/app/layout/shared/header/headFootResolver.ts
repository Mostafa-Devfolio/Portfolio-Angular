import { inject } from "@angular/core";
import { ResolveFn } from "@angular/router";
import { PortfolioService } from "../../../services/portfolio.services";


export const headFootResolve: ResolveFn<any> = () => {
    const service = inject(PortfolioService);
    return service.getHeadFootData();
}