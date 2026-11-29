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
    selector: "app-attendance-chart",
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./attendance-chart.html",
})
export class AttendanceChart implements OnDestroy {
    readonly data = input.required<ActivityChartData>()
    readonly options = input.required<Record<string, unknown>>()

    private readonly canvasRef = viewChild<ElementRef<HTMLCanvasElement>>("chart")
    private chart?: Chart

    protected readonly legendColors = ["#4ade80", "#fbbf24", "#f87171"]
    protected readonly legendLabels = ["Hadir", "Cuti", "Absen"]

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
