import { provideHttpClient, withInterceptors, withXhr } from "@angular/common/http"
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from "@angular/core"
import { provideRouter } from "@angular/router"
import { httpErrorInterceptor } from "@core/interceptors/http-error.interceptor"
import Aura from "@primeuix/themes/aura"
import { providePrimeNG } from "primeng/config"

import { routes } from "./app.routes"

/** Composition root — wiring router, HTTP, interceptor, dan PrimeNG v21. */
export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(routes),
        provideHttpClient(withXhr(), withInterceptors([httpErrorInterceptor])),
        providePrimeNG({
            theme: {
                preset: Aura,
                options: {
                    darkModeSelector: ".dark",
                    cssLayer: {
                        name: "primeng",
                        order: "theme, base, primeng, components, utilities",
                    },
                },
            },
        }),
    ],
}
