import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PortfolioService } from '../../services/portfolio.services';
import { IWork } from '../../core/interfaces/Work.module';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-work',
  imports: [],
  templateUrl: './work.html',
  styleUrl: './work.css',
})
export class Work implements OnInit{

  workData?: IWork

  constructor(private route: ActivatedRoute) { }
  
  ngOnInit(): void {
    this.workData = this.route.snapshot.data['workData']
  }
  
  // ngOnInit(): void {
  //   this.getData();
  // }

  // getData() {
  //   this.work.getWorkData().subscribe({
  //     next: (data: any) => {
  //       this.workData = data;
  //       this.cdr.detectChanges();
  //     },
  //     error: (error: any) => {
  //       console.log(error)
  //     }
  //   })
  // }
}
