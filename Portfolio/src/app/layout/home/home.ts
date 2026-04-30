import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PortfolioService } from '../../services/portfolio.services';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  savedDataHome: any = null;


  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.savedDataHome = this.route.snapshot.data['homeData']
  }



  // getData() {
  //   this.portfolioservice.getHomeData().subscribe({
  //     next: (data: any) => {
  //       this.savedDataHome = data;
  //       this.cdr.detectChanges()
  //     },
  //     error: (error) => {
  //       console.log(error)
  //     }
  //   });
  // }
}
