import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { DashboardServices } from '../../services/dashboard.services';
import { ActivatedRoute } from '@angular/router';
import { IAbout } from '../../core/interfaces/About.module';

@Component({
  selector: 'app-about',
  imports: [ReactiveFormsModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class AboutDashboard implements OnInit {

  aboutData?: IAbout
  constructor(
    private dashboardServices: DashboardServices,
    private route: ActivatedRoute,
  ) { }
  
  ngOnInit(): void {
    this.aboutData = this.route.snapshot.data['aboutMainData'];

    if (this.aboutData) {
      this.aboutForm.patchValue({
        bannerTitle: this.aboutData?.banner?.title,
        bannerDesc: this.aboutData?.banner?.desc,
        aboutHeader: this.aboutData?.about?.header,
        aboutDesc: this.aboutData?.about?.desc,
        aboutExpTitle: this.aboutData?.about?.expTitle,
        expHeader: this.aboutData?.about?.exp?.[0]?.expHeader,
        expDate: this.aboutData?.about?.exp?.[0]?.expDate,
        expDesc: this.aboutData?.about?.exp?.[0]?.expDesc,
      });
    }
  }

  aboutForm = new FormGroup({
    bannerTitle: new FormControl(''),
    bannerDesc: new FormControl(''),
    aboutHeader: new FormControl(''),
    aboutDesc: new FormControl(''),
    aboutExpTitle: new FormControl(''),
    expHeader: new FormControl(''),
    expDate: new FormControl(''),
    expDesc: new FormControl(''),
    aboutImg: new FormControl('')
  });

  onSubmit() {
    let formValue = this.aboutForm.value;
    const formattedData = {
      banner: {
        title: formValue.bannerTitle,
        desc: formValue.bannerDesc,
      },
      about: {
        img: formValue.aboutImg,
        header: formValue.aboutHeader,
        desc: formValue.aboutDesc,
        expTitle: formValue.aboutExpTitle,
        exp: [
          {
            expHeader: formValue.expHeader,
            expDate: formValue.expDate,
            expDesc: formValue.expDesc,
          },
        ],
      },
    };

    this.dashboardServices.postAboutDataDashboard(formattedData).subscribe({
      next: (data) => {
        console.log(data)
      },
      error: (err) => {
        console.log(err)
      }
    })
  }
}
