import {Routes} from '@angular/router';
import {InvitePageComponent } from './invite-page/invite-page.component';

export const INVITE_ROUTES: Routes = [
    {path: '', component: InvitePageComponent, canActivate: [],canDeactivate: []}
];