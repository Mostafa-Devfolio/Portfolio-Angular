import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IHeadFoot } from '../core/interfaces/HeaderFooter.module';

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  constructor(private http: HttpClient) {}

  getHeadFootData() {
    return this.http.get<IHeadFoot>('http://localhost:3002/headfoot');
  }

  getHomeData() {
    return this.http.get('http://localhost:3002/home');
  }

  getWorkData() {
    return this.http.get('http://localhost:3002/work');
  }

  getAboutData() {
    return this.http.get("http://localhost:3002/about");
  }

  getServicesData() {
    return this.http.get("http://localhost:3002/services");
  }

  getContactData() {
    return this.http.get('http://localhost:3002/contact');
  }
}
