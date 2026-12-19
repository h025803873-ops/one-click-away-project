import {Routes} from '@angular/router';
import { SummaryPageComponent } from './summary-page/summary-page.component';
import { sessionGuard } from '../../core/guards/session.guard';

export const SUMMARY_ROUTES: Routes = [
    {path: '', component: SummaryPageComponent, canActivate: [sessionGuard]}
];