import { Routes } from '@angular/router';
import { LoginPage } from './features/auth/pages/login-page/login-page';
import { HomeComponent } from './features/home/pages/home.component';
import { LayoutComponent } from './shared/components/layout/layout.component';
import { UsersList } from './features/users/pages/users-list/users-list';
import { ChatList } from './features/chat/pages/chat-list/chat-list';

export const routes: Routes = [
    {
        path: '',
        component: LayoutComponent,
        children: [
        { path: 'home', component: HomeComponent },
        { path: 'users', component: UsersList },
        { path: 'chat/:userId', component: ChatList },
        // { path: 'settings', component: SettingsComponent },
        ]
    },
    { path: 'login', component: LoginPage },
    { path: '', redirectTo: 'login', pathMatch: 'full' }
];
