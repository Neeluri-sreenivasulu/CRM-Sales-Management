import { Routes } from '@angular/router';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { MainLayout } from './layouts/main-layout/main-layout';

export const routes: Routes = [
    {
        path:'login',
        component:AuthLayout
    },
    {
         path:'dashboard',
         component:MainLayout
    },
    {
         path:'',
         redirectTo:'login',
         pathMatch:'full'
    },
    {
        path:'**',
        redirectTo:'login'
    }
];
