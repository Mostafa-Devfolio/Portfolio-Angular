import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { DashboardServices } from '../../services/dashboard.services';
import { IWork } from '../../core/interfaces/Work.module';

@Component({
  selector: 'app-work',
  imports: [ReactiveFormsModule],
  templateUrl: './work.html',
  styleUrl: './work.css',
})
export class WorkDashboard implements OnInit {

  workData?: IWork
  constructor(private route: ActivatedRoute, private dashboardService: DashboardServices) { }
  
  ngOnInit(): void {
    this.workData = this.route.snapshot.data['workMainData'];

    if (this.workData) {
      this.workForm.patchValue({
        bannerHeader: this.workData?.banner?.header || '',
        bannerContent: this.workData?.banner?.content || '',
        bannerImg: this.workData?.banner?.img?.[0] || null,
        projectTitle: this.workData?.projects?.[0]?.title || '',
        projectUrl: this.workData?.projects?.[0]?.url || '',
        projectSkills: this.workData?.projects?.[0]?.tech?.[0] || '',
        projectImg: this.workData?.projects?.[0]?.img?.[0] || '',
        projectContent: this.workData?.projects?.[0]?.desc || '',
      });
    }
  }


  workForm = new FormGroup({
    bannerHeader: new FormControl(''),
    bannerContent: new FormControl(''),
    bannerImg: new FormControl(''),
    projectTitle: new FormControl(''),
    projectUrl: new FormControl(''),
    projectSkills: new FormControl(''),
    projectImg: new FormControl(''),
    projectContent: new FormControl(''),
  });

  onSubmit() {
    let formValue = this.workForm.value;
    const generatedId = Date.now().toString()
    let techs = formValue.projectSkills ? formValue.projectSkills.split(',').map((tech: String) => tech.trim()) : []
    let formattedData = {
      banner: {
        header: formValue.bannerHeader,
        content: formValue.bannerContent,
        img: formValue.bannerImg,
      },
      projects: [
        {
          id: generatedId,
          title: formValue.projectTitle,
          desc: formValue.projectContent,
          tech: techs,
          url: formValue.projectUrl,
          img: formValue.projectImg,
          isDeleted: false,
        },
      ],
    };

    this.dashboardService.postWorkDataDashboard(formattedData).subscribe({
      next: (data) => {
        console.log(data)
      },
      error: (err) => {
        console.log(err)
      }
    })
  }
}
