import { HttpEventType, HttpInterceptorFn } from "@angular/common/http"
import { tap } from "rxjs"

export const loggingInterceptor: HttpInterceptorFn = (req, next) =>
    next(req).pipe(
        tap((event) => {
            if (event.type === HttpEventType.Response) {
                console.log(`${req.method} ${req.url} → ${event.status}`)
            }
        }),
    )
