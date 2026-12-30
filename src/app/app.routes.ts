
import { Routes } from '@angular/router';
import { PublicLayoutComponent } from './layouts/public-layout/public-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/home/home.component')
            .then(m => m.HomeComponent)
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./features/about/about.component')
            .then(m => m.AboutComponent)
      },
      {
        path: 'services',
        loadComponent: () =>
          import('./features/services/services.component')
            .then(m => m.ServicesComponent)
      },
      {
        path: 'portfolio',
        loadComponent: () =>
          import('./features/portfolio/portfolio.component')
            .then(m => m.PortfolioComponent)
      },
      {
        path: 'pricing',
        loadComponent: () =>
          import('./features/pricing/pricing.component')
            .then(m => m.PricingComponent)
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./features/contact/contact.component')
            .then(m => m.ContactComponent)
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
