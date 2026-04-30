import { ActivatedRoute } from '@angular/router';
import { IAbout } from '../../core/interfaces/About.module';
import { PortfolioService } from './../../services/portfolio.services';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {

  aboutData?: IAbout

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.aboutData = this.route.snapshot.data['aboutData']
  }
  
  // ngOnInit(): void {
  //   this.portfolioService.getAboutData().subscribe({
  //     next: (data: any) => {
  //       this.aboutData = data;
  //     },
  //     error: (err: any) => {
  //       console.log(err)
  //     }
  //   })
  // }
}
