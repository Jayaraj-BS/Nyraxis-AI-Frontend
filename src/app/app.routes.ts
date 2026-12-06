import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/landingpage/landingpage.component')
        .then(m => m.LandingpageComponent)
  },
  {
    path: 'lifestyle',
    loadComponent: () =>
      import('./components/lifestyle/lifestyle.component')
        .then(m => m.LifestyleComponent)
  },
  {
    path: 'report',
    loadComponent: () =>
      import('./components/report/report.component')
        .then(m => m.ReportComponent)
  },
  {
    path: 'metabolic',
    loadComponent: () =>
      import('./components/metabolic/metabolic.component')
        .then(m => m.MetabolicComponent)
  },
  {
    path: 'trajectory',
    loadComponent: () =>
      import('./components/trajectory/trajectory.component')
        .then(m => m.TrajectoryComponent)
  },
  {
    path: 'executive',
    loadComponent: () =>
      import('./components/executive/executive.component')
        .then(m => m.ExecutiveComponent)
  }
];
