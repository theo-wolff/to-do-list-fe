import { Routes } from '@angular/router';
import { Home } from '../home/home';
import { CreateTask } from '../create-task/create-task';

export const routes: Routes = [
    {
        path: 'home',
        component: Home
    },
    {
        path: 'create',
        component: CreateTask
    },
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    }
];
