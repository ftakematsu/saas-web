import { Routes } from '@angular/router';
import { LoginPage } from './features/auth/pages/login-page/login-page';
import { HomeComponent } from './features/home/pages/home.component/home.component';

export const routes: Routes = [
    { path: 'login', component: LoginPage },
    { path: 'home', component: HomeComponent },
    { path: '', redirectTo: 'login', pathMatch: 'full' }
];
