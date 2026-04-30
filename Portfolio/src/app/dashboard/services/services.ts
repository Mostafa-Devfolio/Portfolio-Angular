import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { DashboardServices } from '../../services/dashboard.services';
import { IServices } from '../../core/interfaces/Services.module';

@Component({
  selector: 'app-services',
  imports: [ReactiveFormsModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class ServicesDashboard implements OnInit {

  servicesData?: IServices
  constructor(
    private route: ActivatedRoute,
    private dashboardService: DashboardServices,
  ) { }
  
  ngOnInit(): void {
    this.servicesData = this.route.snapshot.data['servicesMainData'];

    if (this.servicesData) {
      this.serviceForm.patchValue({
        bannerHeader: this.servicesData?.banner?.header,
        bannerDesc: this.servicesData?.banner?.desc,
        serviceTitle: this.servicesData?.services?.[0]?.title,
        serviceColor: this.servicesData?.services?.[0]?.color,
        serviceIcon: this.servicesData?.services?.[0]?.icon,
        serviceDesc: this.servicesData?.services?.[0]?.desc,
      });
    }
  }
  serviceForm = new FormGroup({
    bannerHeader: new FormControl(''),
    bannerDesc: new FormControl(''),
    serviceTitle: new FormControl(''),
    serviceColor: new FormControl(''),
    serviceIcon: new FormControl(''),
    serviceDesc: new FormControl('')
  });

  onSubmit() {
    let formValue = this.serviceForm.value;
    const formattedData = {
      banner: {
        header: formValue.bannerHeader,
        desc: formValue.bannerDesc,
      },
      services: [
        {
          title: formValue.serviceTitle,
          desc: formValue.serviceDesc,
          icon: formValue.serviceIcon,
          color: formValue.serviceColor,
        },
      ],
    };
    this.dashboardService.postServicesDataDashboard(formattedData).subscribe({
      next: (data) => {
        console.log(data)
      },
      error: (err) => {
        console.log(err)
      }
    })
  }
}
