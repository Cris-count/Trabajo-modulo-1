import { Routes } from '@angular/router';
import { EmailCampaignsPageComponent } from './features/email-campaigns/pages/email-campaigns-page/email-campaigns-page.component';

export const routes: Routes = [
  { path: '', component: EmailCampaignsPageComponent },
  {
    path: 'email-campaigns',
    loadComponent: () =>
      import(
        './features/email-campaigns/pages/email-campaigns-page/email-campaigns-page.component'
      ).then((m) => m.EmailCampaignsPageComponent),
  },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];
