import { Component, OnInit } from '@angular/core';
import { DashboardServices } from '../../services/dashboard.services';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { IContact } from '../../core/interfaces/Contact.module';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactDashboard implements OnInit {
  contactData?: IContact
  constructor(private dashboardServices: DashboardServices, private route: ActivatedRoute) {}


  ngOnInit(): void {
    this.contactData = this.route.snapshot.data['contactMainData'];

    if (this.contactData) {
      this.contactForm.patchValue({
        bannerHeader: this.contactData?.banner?.header,
        bannerDesc: this.contactData?.banner?.content,
        emailHeader: this.contactData?.details?.header,
        emailDesc: this.contactData?.details?.details,
        email: this.contactData?.details?.email,
        locationHeader: this.contactData?.locationMe?.header,
        locationDesc: this.contactData?.locationMe?.details,
        locationAddress: this.contactData?.locationMe?.location,
      });
    }
  }
  contactForm = new FormGroup({
    bannerHeader: new FormControl(''),
    bannerDesc: new FormControl(''),
    emailHeader: new FormControl(''),
    emailDesc: new FormControl(''),
    email: new FormControl(''),
    locationHeader: new FormControl(''),
    locationDesc: new FormControl(''),
    locationAddress: new FormControl('')
  });

  onSubmit() {
    let formValue = this.contactForm.value;
    let formattedData = {
      header: formValue?.bannerHeader,
      content: formValue?.bannerDesc,
      headerEmail: formValue?.emailHeader,
      descEmail: formValue?.emailDesc,
      email: formValue?.email,
      headerLocation: formValue?.locationHeader,
      descLocation: formValue?.locationDesc,
      location: formValue?.locationAddress
    };

    this.dashboardServices.postContactDataDashboard(formattedData).subscribe({
      next: (data) => { console.log(data) },
      error: (err) => {console.log(err)}
    })
  }
}
