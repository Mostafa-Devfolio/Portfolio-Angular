import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DashboardServices } from '../../services/dashboard.services';
import { IHome } from '../../core/interfaces/Home.module';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeDashboard implements OnInit {
  homeData?: IHome;

  homeForm = new FormGroup({
    name: new FormControl(''),
    buttonName: new FormControl(''),
    work: new FormControl(''),
    desc: new FormControl(''),
    title: new FormControl(''),
    skills: new FormControl(''),
    icons: new FormControl('')
  });

  constructor(private route: ActivatedRoute, private dashboardService: DashboardServices) { }
  
  
  ngOnInit(): void {
    this.homeData = this.route.snapshot.data['homeData'];
    if (this.homeData) {
      this.homeForm.patchValue({
        name: this.homeData?.banner?.name || '',
        buttonName: this.homeData?.banner?.buttonName || '',
        work: this.homeData?.banner?.work?.[0] || [],
        desc: this.homeData?.about?.desc,
        title: this.homeData?.languages?.[0]?.title || '',
        skills: this.homeData?.languages?.[0].skills?.[0] || '',
        icons: this.homeData?.languages?.[0]?.icon || '',
      });
    }
  }

  onSubmit() {
    let formValue = this.homeForm?.value
    let workArray = formValue?.work
      ? formValue.work.split(',').map((skill: string) => skill.trim())
      : [];
    let skillsArray = formValue?.skills ? formValue.skills.split(',').map((skill: string) => skill.trim()) : [];

    const formattedData = {
      name: formValue?.name,
      buttonName: formValue?.buttonName,
      work: workArray,
      desc: formValue?.desc,
      title: formValue?.title,
      skills: skillsArray,
      icons: formValue?.icons
    };
    this.dashboardService.postHomeDataDashboard(formattedData).subscribe({
      next: (data) => {
        console.log(data)
      },
      error: (err) => {
        console.log(err)
      }
    })
  }
}
