import { provideHttpClient, withInterceptors, withXhr } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideSpartanHlm } from '@spartan-ng/helm/utils';

import { routes } from './app.routes';
import {
  exampleHeaderInterceptor,
  loggingInterceptor,
} from './core/interceptors';

/** Composition root — wiring router, HTTP, interceptor, dan Spartan HLM. */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withXhr(), withInterceptors([exampleHeaderInterceptor, loggingInterceptor])),
    provideSpartanHlm(),
  ],
};
