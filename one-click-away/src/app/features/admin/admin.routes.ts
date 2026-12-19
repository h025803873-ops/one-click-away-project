import {Routes} from '@angular/router';
import { LoginPageComponent } from './login-page/login-page.component';
import { DashboardPageComponent  } from './dashboard-page/dashboard-page.component';
import { authGuard } from '../../core/guards/auth.guard';
export const ADMIN_ROUTES: Routes = [
    {path: 'login', component: LoginPageComponent },
    {path: '', component: DashboardPageComponent, canActivate: [authGuard]}
]