import { HttpInterceptorFn } from '@angular/common/http';

export const exampleHeaderInterceptor: HttpInterceptorFn = (req, next) =>
  next(req.clone({ setHeaders: { 'X-Example-Header': 'example' } }));
