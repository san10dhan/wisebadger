import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';

import { inject } from '@angular/core';
import { finalize, catchError, throwError } from 'rxjs';

import { LoadingService } from '../services/loading.service';

export const httpInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);

  loadingService.show();

  const token = localStorage.getItem('access_token');

  const authReq = token
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      })
    : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      switch (error.status) {
        case 401:
          console.error('Unauthorized request');
          break;

        case 403:
          console.error('Access forbidden');
          break;

        case 500:
          console.error('Internal server error');
          break;

        default:
          console.error('HTTP error:', error.message);
      }

      return throwError(() => error);
    }),

    finalize(() => loadingService.hide()),
  );
};
