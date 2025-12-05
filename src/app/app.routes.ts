import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/login/login';
import { Dashboard } from './features/dashboard/dashboard'
import { AuthGuard } from './core/guards/auth-guard';
import { Error } from './shared/error/error';
import { Layout } from './Layout/layout/layout';
import { UserComponent } from './features/user/user';
import { error } from 'console';
import { Settings } from './settings/settings';
import { Reports } from './features/reports/reports';



export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'errorpage', component: Error },
  {
    path: '',
    component: Layout, // 👈 layout wraps authenticated routes
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'user', component: UserComponent },
      { path: 'reports', component: Reports },
      { path: 'settings', component: Settings },
      // add more routes like reports, settings, etc.
    ]
  },
  // { path: 'dashboard', component: Dashboard, canActivate: [AuthGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: '**', redirectTo: 'login' }, // Redirect any unknown path to login
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }