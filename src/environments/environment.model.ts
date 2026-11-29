/**
 * Kontrak konfigurasi environment frontend.
 *
 * CATATAN KEAMANAN: hanya simpan nilai PUBLIK di sini (semua nilai ikut ter-bundle
 * ke JavaScript browser). Jangan pernah menaruh API secret, password, atau private token.
 */
export interface Environment {
    readonly production: boolean
    readonly appName: string
    readonly appFooter: string
    readonly apiBaseUrl: string
    readonly features: {
        readonly analytics: boolean
    }
    /** Semua teks placeholder UI yang bisa diganti per environment. */
    readonly texts: {
        readonly searchEmployees: string
        readonly searchAttendance: string
        readonly searchDocuments: string
        readonly searchDashboard: string
        readonly dateRange: string
        readonly notificationLabel: string
        readonly notificationCount: number
        readonly activityBadge: string
    }
    readonly publicKeys: {
        /** Public DSN untuk pelaporan error (mis. Sentry). */
        readonly sentryDsn: string
        /** Public Measurement ID untuk analytics (mis. GA4 `G-XXXXXXXXXX`). */
        readonly googleAnalyticsId: string
        /** Public browser key (wajib dibatasi domain/HTTP referrer di konsol provider). */
        readonly mapsApiKey: string
    }
}
