import { ChangeDetectionStrategy, Component, inject } from "@angular/core"
import { RouterOutlet } from "@angular/router"

import { APP_ENV } from "@core/config/env"

import { AppFooter } from "./footer"
import { AppHeader } from "./header"

import { AppNav, NavLink } from "./nav"

/** Layout tingkat aplikasi. Satu-satunya pemilik shell + outlet utama. */
@Component({
    selector: "app-layout",
    imports: [AppHeader, AppNav, AppFooter, RouterOutlet],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./app-layout.html",
    host: { class: "block" },
})
export class AppLayout {
    private readonly env = inject(APP_ENV)

    protected readonly appName = this.env.appName
    protected readonly appFooterTitle = this.env.appFooter

    /** Layout yang menentukan peta navigasi; Nav hanya merender (DIP). */
    protected readonly links: readonly NavLink[] = [
        { label: "Dashboard", path: "/dashboard", icon: "home" },
        { label: "Karyawan", path: "/employees", icon: "groups" },
        { label: "Absensi", path: "/attendance", icon: "calendar_month" },
        { label: "Dokumen", path: "/documents", icon: "description" },
    ]
}
