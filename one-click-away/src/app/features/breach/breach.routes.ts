import {Routes} from '@angular/router';
import { BreachPageComponent } from './breach-page/breach-page.component';
import { sessionGuard } from '../../core/guards/session.guard';
import { exitGuard } from '../../core/guards/exit.guard';

export const BREACH_ROUTES: Routes = [
    {path: '', component: BreachPageComponent, canActivate: [sessionGuard], canDeactivate: [exitGuard]}
];