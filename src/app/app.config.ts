/*
* File: app.config.ts
* Author: Nagy Áron
* Copyright: 2026, Nagy Áron
* Group: Szoft IIN
* Date: 2026-12-07
* Github: https://github.com/lopnifox/
* Licenc: MIT
*/

import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeHu from '@angular/common/locales/hu';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

registerLocaleData(localeHu);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: LOCALE_ID, useValue: 'hu' },
  ],
};
