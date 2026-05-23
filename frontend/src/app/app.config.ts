import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { autenticadorInterceptor } from './core/interceptors/autenticador.interceptor';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // archivo de rutas
    provideRouter(routes),
    // el httpclient con el interceptor que mete la cabecera con el token
    provideHttpClient(withInterceptors([autenticadorInterceptor])),
  ]
};
