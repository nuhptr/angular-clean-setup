import { ChangeDetectionStrategy, Component } from "@angular/core"
import { RouterLink } from "@angular/router"

@Component({
    selector: "app-not-found-page",
    imports: [RouterLink],
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: "block" },
    template: `
        <main class="mx-auto grid max-w-160 gap-3 px-4 py-12 text-center">
            <h2 class="text-2xl font-semibold">Halaman tidak ditemukan</h2>
            <p class="page-muted">URL yang Anda buka tidak tersedia.</p>
            <a class="btn-action justify-self-center" routerLink="/dashboard">
                Kembali ke dashboard
            </a>
        </main>
    `,
})
export class NotFoundPage {}
