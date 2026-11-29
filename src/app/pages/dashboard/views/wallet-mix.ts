import { ChangeDetectionStrategy, Component, input } from "@angular/core"
import { HlmBadge } from "@spartan-ng/helm/badge"
import { HlmButton } from "@spartan-ng/helm/button"

import { WalletAsset } from "../models/dashboard.entity"

/** Presentational View: komposisi wallet + tombol aksi, full Tailwind. */
@Component({
    selector: "app-wallet-mix",
    imports: [HlmButton, HlmBadge],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./wallet-mix.html",
})
export class WalletMix {
    readonly assets = input<WalletAsset[]>([])
    readonly total = input.required<string>()
    readonly change = input.required<string>()
}
