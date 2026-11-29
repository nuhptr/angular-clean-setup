import type { Environment } from "./environment.model"

export const environment: Environment = {
    production: false,
    appName: "Angular Clean Setup (Dev)",
    appFooter: "MVVM Architecture · Dev",
    apiBaseUrl: "/api",
    features: {
        analytics: false,
    },
    texts: {
        searchEmployees: "Nama atau email",
        searchAttendance: "Nama karyawan",
        searchDocuments: "Judul atau pemilik",
        searchDashboard: "Cari karyawan",
        dateRange: "06/11/2024 - 06/22/2024",
        notificationLabel: "Notifikasi",
        notificationCount: 1,
        activityBadge: "Hari ini",
    },
    publicKeys: {
        sentryDsn: "",
        googleAnalyticsId: "",
        mapsApiKey: "",
    },
}
