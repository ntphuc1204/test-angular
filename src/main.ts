import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { registerLocaleData } from '@angular/common';
import localeJa from '@angular/common/locales/ja';

import { MAT_DATE_LOCALE, DateAdapter } from '@angular/material/core';
import { App } from './app/app.component';
import { routes } from './app/app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

/* Register Japanese locale */
registerLocaleData(localeJa);

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideAnimationsAsync(),

    /* Datepicker Japanese */
    { provide: MAT_DATE_LOCALE, useValue: 'ja-JP' }
  ]
});
