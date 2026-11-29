import { provideHttpClient, withInterceptors, withXhr } from "@angular/common/http"
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from "@angular/core"
import { provideRouter } from "@angular/router"
import { DateTime } from "luxon"
import { provideHlmDateRangePickerConfig } from "@spartan-ng/helm/date-picker"
import { provideSpartanHlm } from "@spartan-ng/helm/utils"

import { routes } from "./app.routes"
import { exampleHeaderInterceptor, loggingInterceptor } from "./core/interceptors"

/** Composition root — wiring router, HTTP, interceptor, dan Spartan HLM. */
const formatRange = (dates: [Date | null, Date | null]): string =>
    dates
        .filter((date): date is Date => date instanceof Date)
        .map((date) => DateTime.fromJSDate(date).toFormat("MM/dd/yyyy"))
        .join(" - ")

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(routes),
        provideHttpClient(
            withXhr(),
            withInterceptors([exampleHeaderInterceptor, loggingInterceptor]),
        ),
        provideSpartanHlm(),
        provideHlmDateRangePickerConfig<Date>({
            formatDates: formatRange,
            formatInputDates: formatRange,
            parseDate: (value) => {
                const parts = value
                    .split(" - ")
                    .map((part) => DateTime.fromFormat(part.trim(), "MM/dd/yyyy"))
                if (parts.some((date) => !date.isValid)) return null
                const start = parts[0].toJSDate()
                const end = (parts[1] ?? parts[0]).toJSDate()
                return [start, end]
            },
        }),
    ],
}
