import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home } from './layout/home/home';
import { About } from './layout/about/about';
import { Contact } from './layout/contact/contact';
import { Services } from './layout/services/services';
import { Work } from './layout/work/work';
import { homeResolver } from './layout/home/resolver';
import { serviceResolve } from './layout/services/resolveService';
import { aboutResolver } from './layout/about/aboutResolve';
import { contactResolver } from './layout/contact/contactResolver';
import { workResolve } from './layout/work/workResolver';
import { headFootResolve } from './layout/shared/header/headFootResolver';
import { HomeDashboard } from './dashboard/home/home';
import { Dashboard } from './dashboard/dashboard';
import { ServicesDashboard } from './dashboard/services/services';
import { ContactDashboard } from './dashboard/contact/contact';
import { WorkDashboard } from './dashboard/work/work';
import { AboutDashboard } from './dashboard/about/about';
import { homeDashboardResolver } from './dashboard/home/home.resolver';

export const routes: Routes = [
  {
    path: 'dashboard',
    component: Dashboard,
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        component: HomeDashboard,
        resolve: { homeData: homeDashboardResolver },
      },
      {
        path: 'services',
        component: ServicesDashboard,
        resolve: { servicesMainData: serviceResolve },
      },
      {
        path: 'contact',
        component: ContactDashboard,
        resolve: { contactMainData: contactResolver },
      },
      {
        path: 'work',
        component: WorkDashboard,
        resolve: { workMainData: workResolve },
      },
      {
        path: 'about',
        component: AboutDashboard,
        resolve: { aboutMainData: aboutResolver },
      },
    ],
  },
  {
    path: '',
    component: Layout,
    resolve: { headFootData: headFootResolve },
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home',
        component: Home,
        resolve: { homeData: homeResolver },
        runGuardsAndResolvers: 'always',
      },
      { path: 'about', component: About, resolve: { aboutData: aboutResolver } },
      { path: 'contact', component: Contact, resolve: { contactData: contactResolver } },
      { path: 'services', component: Services, resolve: { serviceData: serviceResolve } },
      { path: 'work', component: Work, resolve: { workData: workResolve } },
    ],
  },
];
