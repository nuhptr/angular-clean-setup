import {
    afterRenderEffect,
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    input,
    OnDestroy,
    viewChild,
} from "@angular/core"
import Chart from "chart.js/auto"

interface ActivityChartData {
    labels: string[]
    datasets: {
        label: string
        data: number[]
        backgroundColor: string
        borderRadius?: number
        borderSkipped?: boolean
        barPercentage?: number
    }[]
}

/** Presentational View: grafik Chart.js murni + legenda buatan sendiri. */
@Component({
    selector: "app-portfolio-activity",
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./portfolio-activity.html",
})
export class PortfolioActivity implements OnDestroy {
    readonly data = input.required<ActivityChartData>()
    readonly options = input.required<Record<string, unknown>>()

    private readonly canvasRef = viewChild<ElementRef<HTMLCanvasElement>>("chart")
    private chart?: Chart

    protected readonly legendColors = ["#6b6b73", "#a1a1a8", "#e5e5e7"]
    protected readonly legendLabels = ["Personal Wallet", "Corporate Wallet", "Investment Wallet"]

    constructor() {
        // Chart.js butuh DOM; afterRenderEffect menjamin canvas sudah tersedia.
        afterRenderEffect(() => {
            const canvas = this.canvasRef()?.nativeElement
            if (!canvas) return

            const data = this.data()
            const options = this.options()

            if (this.chart) {
                this.chart.data = data as never
                this.chart.options = options as never
                this.chart.update()
            } else {
                this.chart = new Chart(canvas, {
                    type: "bar",
                    data: data as never,
                    options: options as never,
                })
            }
        })
    }

    ngOnDestroy(): void {
        this.chart?.destroy()
    }
}
