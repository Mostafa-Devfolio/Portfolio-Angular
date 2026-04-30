import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PortfolioService } from '../../services/portfolio.services';
import { IServices } from '../../core/interfaces/Services.module';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services implements OnInit {

  servicesData?: IServices;

  constructor(private route: ActivatedRoute) { }
  
  ngOnInit(): void {
    this.servicesData = this.route.snapshot.data['serviceData']
  }
  
  // ngOnInit(): void {
  //   this.portfolioService.getServicesData().subscribe({
  //     next: (data: any) => {
  //       this.servicesData = data;
  //       this.cdr.detectChanges();
  //     },
  //     error: (err: any) => {
  //       console.log(err);
  //     }
  //   })
  // }
}
