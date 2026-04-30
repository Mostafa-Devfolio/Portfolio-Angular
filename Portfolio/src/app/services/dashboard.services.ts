import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root',
})
export class DashboardServices {
  constructor(private http: HttpClient) {}

  // GET Methods
  getHomeDataDashboard() {
    return this.http.get('http://localhost:3002/home');
  }
  getWorkDataDashboard() {
    return this.http.get('http://localhost:3002/work');
  }
  getAboutDataDashboard() {
    return this.http.get('http://localhost:3002/about');
  }
  getServicesDataDashboard() {
    return this.http.get('http://localhost:3002/services');
  }
  getContactDataDashboard() {
    return this.http.get('http://localhost:3002/contact');
  }

  //POST methods
  postHomeDataDashboard(formData: any) {
    console.log(formData);
    const data = {
      banner: {
        name: formData.name,
        work: formData.work,
        buttonName: formData.buttonName,
      },
      about: {
        img: '',
        desc: formData.desc,
      },
      languages: [
        {
          icon: formData.icons,
          title: formData.title,
          skills: formData.skills,
        },
      ],
    };
    console.log(data);
    return this.http.post('http://localhost:3002/home', data);
  }
  postWorkDataDashboard(myData: any) {
    return this.http.post('http://localhost:3002/work', myData);
  }
  postAboutDataDashboard(formattedData: any) {
    return this.http.post('http://localhost:3002/about', formattedData);
  }
  postServicesDataDashboard(myData: any) {
    return this.http.post('http://localhost:3002/services', myData);
  }
  postContactDataDashboard(formData: any) {
    const data = {
      banner: {
        header: formData.header,
        content: formData.content,
      },
      details: {
        header: formData.headerEmail,
        details: formData.descEmail,
        email: formData.email,
      },
      locationMe: {
        header: formData.headerLocation,
        details: formData.descLocation,
        location: formData.location,
      },
    };
    return this.http.post('http://localhost:3002/contact', data);
  }
}