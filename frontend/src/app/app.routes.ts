import { Routes } from '@angular/router';
import { autenticadorGuard } from './core/guards/autenticador.guard';

export const routes: Routes = [

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // Ruta por defecto → redirige a /inicio
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    {
        path: '',
        redirectTo: 'inicio',
        pathMatch: 'full'
    },

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // Rutas públicas
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    {
        path: 'inicio',
        loadComponent: () => import('./features/inicio/inicio')
            .then(m => m.Inicio)
    },
    {
        path: 'login',
        loadComponent: () => import('./features/login/login')
            .then(m => m.Login)
    },
    {
        path: 'register',
        loadComponent: () => import('./features/register/register')
            .then(m => m.Register)
    },

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // Rutas privadas (con Guard)
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    {
        path: 'reservar',
        loadComponent: () => import('./features/reservar/reservar')
            .then(m => m.Reservar),
        canActivate: [autenticadorGuard]
    },
    {
        path: 'perfil',
        loadComponent: () => import('./features/perfil/perfil')
            .then(m => m.Perfil),
        canActivate: [autenticadorGuard]
    },

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // Ruta 404 → redirige a /inicio
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    {
        path: '**',
        redirectTo: 'inicio'
    }
];