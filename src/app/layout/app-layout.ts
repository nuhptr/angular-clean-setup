import { ChangeDetectionStrategy, Component } from "@angular/core"
import { RouterOutlet } from "@angular/router"

import { APP_CONFIG } from "../core"
import { AppFooter } from "./footer"
import { AppHeader } from "./header"
import { AppNav, NavLink } from "./nav"

/** Layout tingkat aplikasi. Satu-satunya pemilik shell + outlet utama. */
@Component({
    selector: "app-layout",
    imports: [AppHeader, AppNav, AppFooter, RouterOutlet],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./app-layout.html",
    styleUrl: "./app-layout.css",
})
export class AppLayout {
    protected readonly appName = APP_CONFIG.APP_NAME

    /** Layout yang menentukan peta navigasi; Nav hanya merender (DIP). */
    protected readonly links: readonly NavLink[] = [
        { label: "Dashboard", path: "/dashboard", icon: "home" },
        { label: "Karyawan", path: "/employees", icon: "groups" },
        { label: "Absensi", path: "/attendance", icon: "calendar_month" },
        { label: "Dokumen", path: "/documents", icon: "description" },
    ]
}
