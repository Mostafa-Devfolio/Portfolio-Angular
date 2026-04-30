import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IContact } from '../../core/interfaces/Contact.module';
import { PortfolioService } from '../../services/portfolio.services';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {

  contactData?: IContact

  constructor(private route: ActivatedRoute) { }
  
  ngOnInit(): void {
    this.contactData = this.route.snapshot.data['contactData']
  }

  // ngOnInit(): void {
  //   this.portfolioservice.getContactData().subscribe({
  //     next: (data: any) => {
  //       this.contactData = data;
  //       this.cdr.detectChanges();
  //     },
  //     error: (err) => {
  //       console.log(err);
  //     },
  //   });
  // }
  


}
