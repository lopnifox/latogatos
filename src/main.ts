/*
* File: main.ts
* Author: Nagy Áron
* Copyright: 2026, Nagy Áron
* Group: Szoft IIN
* Date: 2026-12-07
* Github: https://github.com/lopnifox/
* Licenc: MIT
*/

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
