import { ChangeDetectionStrategy, Component } from "@angular/core"
import { RouterLink } from "@angular/router"

@Component({
    selector: "app-not-found-page",
    imports: [RouterLink],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <main class="not-found">
            <h2>Halaman tidak ditemukan</h2>
            <p>URL yang Anda buka tidak tersedia.</p>
            <a routerLink="/dashboard">Kembali ke dashboard</a>
        </main>
    `,
    styles: `
        :host {
            display: block;
        }
        .not-found {
            max-width: 40rem;
            margin-inline: auto;
            padding: 3rem 1rem;
            text-align: center;
        }
        p {
            color: var(--muted-foreground, #666);
        }
    `,
})
export class NotFoundPage {}
