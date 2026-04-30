import { Component, OnInit, NgZone } from '@angular/core'; // 1. Import NgZone
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { PortfolioService } from '../../../services/portfolio.services';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  savedData: any = null;

  constructor(private route: ActivatedRoute){}

  ngOnInit() {
    this.savedData = this.route.snapshot.data['headFootData']
  }

  // async getData() {
  //   this.portfolioservice.getHeadFootData().subscribe({
  //     next: (data: any) => {
  //       this.savedData = data;
  //     },
  //     error: (error) => {
  //       console.log(error);
  //     }
  //   });
  // }
}
