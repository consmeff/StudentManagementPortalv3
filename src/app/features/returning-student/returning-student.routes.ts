import { Routes } from '@angular/router';
import { HOSTEL_ROUTES } from '../../constants/hostel.constants';
import { featureAccessGuard } from '../../services/feature-access.guard';
import { ReturningCgpaTrackerComponent } from './pages/returning-cgpa-tracker/returning-cgpa-tracker.component';
import { ReturningCoursesComponent } from './pages/returning-courses/returning-courses.component';
import { ReturningDashboardComponent } from './pages/returning-dashboard/returning-dashboard.component';
import { ReturningExeatDetailComponent } from './pages/returning-exeat-detail/returning-exeat-detail.component';
import { ReturningExeatsComponent } from './pages/returning-exeats/returning-exeats.component';
import { ReturningHostelComponent } from './pages/returning-hostel/returning-hostel.component';
import { ReturningPaymentComponent } from './pages/returning-payment/returning-payment.component';
import { ReturningProfileComponent } from './pages/returning-profile/returning-profile.component';
import { ReturningResultsComponent } from './pages/returning-results/returning-results.component';

export default [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    component: ReturningDashboardComponent,
    canActivate: [featureAccessGuard],
    data: { feature: 'dashboard' }
  },
  {
    path: 'courses',
    component: ReturningCoursesComponent,
    canActivate: [featureAccessGuard],
    data: { feature: 'courses' }
  },
  {
    path: 'results',
    component: ReturningResultsComponent,
    canActivate: [featureAccessGuard],
    data: {
      feature: 'results'
    }
  },
  {
    path: 'cgpa-tracker',
    component: ReturningCgpaTrackerComponent,
    canActivate: [featureAccessGuard],
    data: {
      feature: 'cgpaTracker'
    }
  },
  {
    path: 'hostel',
    component: ReturningHostelComponent,
    canActivate: [featureAccessGuard],
    data: {
      feature: 'hostel'
    }
  },
  {
    path: HOSTEL_ROUTES.exeatsPath,
    component: ReturningExeatsComponent,
    canActivate: [featureAccessGuard],
    data: {
      feature: 'hostel'
    }
  },
  {
    path: HOSTEL_ROUTES.exeatDetailPath,
    component: ReturningExeatDetailComponent,
    canActivate: [featureAccessGuard],
    data: {
      feature: 'hostel'
    }
  },
  {
    path: 'profile',
    component: ReturningProfileComponent,
    canActivate: [featureAccessGuard],
    data: {
      feature: 'profile'
    }
  },
  {
    path: 'payment',
    component: ReturningPaymentComponent,
    canActivate: [featureAccessGuard],
    data: {
      feature: 'payment'
    }
  },
  { path: '**', redirectTo: 'dashboard' }
] as Routes;
