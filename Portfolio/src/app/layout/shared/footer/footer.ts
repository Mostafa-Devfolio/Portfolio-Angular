import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PortfolioService } from '../../../services/portfolio.services';
import { IHeadFoot } from '../../../core/interfaces/HeaderFooter.module';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer implements OnInit {

  footer?: IHeadFoot;

  constructor(private route: ActivatedRoute) {}
  

  ngOnInit(): void {
    this.footer = this.route.snapshot.data['headFootData']
  }
  // ngOnInit(): void {
  //   this.foot.getHeadFootData().subscribe({
  //     next: (data: IHeadFoot) => {
  //       console.log(data)
  //       this.footer = data
  //       this.cdr.detectChanges();
  //     },
  //     error: (error) => {
  //       console.log(error)
  //     }
  //   })
  // }

}
