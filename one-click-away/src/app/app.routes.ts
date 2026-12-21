import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./features/home/home-page.component').then((m) => m.HomePageComponent) },
    { path: 'invite/:id', loadChildren: () => import('./features/invite/invite.routes').then((m) => m.INVITE_ROUTES) },
    { path: 'breach/:sessionId', loadChildren: () => import('./features/breach/breach.routes').then((m) => m.BREACH_ROUTES) },
    { path: 'summary/:sessionId', loadChildren: () => import('./features/summary/summary.routes').then((m) => m.SUMMARY_ROUTES) },
    { path: 'admin', loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES) },
    { path: '**', loadComponent: () => import('./shared/components/not-found/not-found.component').then((m) => m.NotFoundComponent) },
];
