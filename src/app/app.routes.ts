/*
* File: app.routes.ts
* Author: Nagy Áron
* Copyright: 2026, Nagy Áron
* Group: Szoft IIN
* Date: 2026-12-07
* Github: https://github.com/lopnifox/
* Licenc: MIT
*/

import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Telepulesek } from './telepulesek/telepulesek';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'telepulesek', component: Telepulesek },
  { path: '**', redirectTo: 'home' },
];
