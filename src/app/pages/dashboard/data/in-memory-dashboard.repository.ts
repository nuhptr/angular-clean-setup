import { Injectable } from "@angular/core"
import { Observable, of } from "rxjs"

import { ActivityRow, DashboardSnapshot, MonthlyActivity } from "../models/dashboard.entity"
import { DashboardRepository } from "../models/dashboard.repository"

const MONTHS = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
] as const

const MONTHLY_TOTALS = [
    10000, 23000, 19500, 18500, 22000, 18500, 26000, 29500, 26500, 23000, 27000, 14000,
] as const

function buildMonthly(): MonthlyActivity[] {
    return MONTHS.map((label, index) => {
        const total = MONTHLY_TOTALS[index]
        const personal = Math.round(total * 0.4)
        const corporate = Math.round(total * 0.4)
        return { label, personal, corporate, investment: total - personal - corporate }
    })
}

function buildActivities(): ActivityRow[] {
    const base: ActivityRow[] = [
        {
            id: "#1254",
            name: "Amy Elsner",
            initials: "AE",
            coin: "BTC",
            date: "May 5th",
            process: "Buy",
        },
        {
            id: "#2355",
            name: "Anna Fali",
            initials: "AF",
            coin: "ETH",
            date: "Mar 17th",
            process: "Buy",
        },
        {
            id: "#1235",
            name: "Stephen Shaw",
            initials: "SS",
            coin: "BTC",
            date: "May 24th",
            process: "Sell",
        },
    ]

    const names = [
        "Asiya Javayant",
        "Bernardo Dominic",
        "Chloe Stokes",
        "Dakota Torres",
        "Elwin Sharvill",
        "Fiona Garcia",
        "Giovanni Ricci",
        "Hannah Brooks",
    ]
    const dates = ["Jun 2nd", "Apr 11th", "Feb 28th", "Jul 9th", "Jan 14th"]

    const rest: ActivityRow[] = Array.from({ length: 17 }, (_, index) => {
        const name = names[index % names.length]
        return {
            id: `#${3000 + index}`,
            name,
            initials: name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2),
            coin: index % 3 === 0 ? "ETH" : "BTC",
            date: dates[index % dates.length],
            process: index % 4 === 2 ? "Sell" : "Buy",
        }
    })

    return [...base, ...rest]
}

/** Data dummy realistis; bisa diganti HttpDashboardRepository lewat provider route. */
@Injectable()
export class InMemoryDashboardRepository implements DashboardRepository {
    getSnapshot(): Observable<DashboardSnapshot> {
        return of({
            kpis: [
                {
                    id: "balance",
                    label: "Total balance",
                    value: "$1.42M",
                    icon: "wallet",
                    badge: "+12.4%",
                    tone: "positive",
                },
                {
                    id: "flow",
                    label: "Net flow",
                    value: "$284.6K",
                    icon: "swap_horiz",
                    badge: "+8.2%",
                    tone: "positive",
                },
                {
                    id: "orders",
                    label: "Open orders",
                    value: "128",
                    icon: "bolt",
                    badge: "Live",
                    tone: "live",
                },
                {
                    id: "risk",
                    label: "Risk score",
                    value: "24%",
                    icon: "shield",
                    badge: "Low",
                    tone: "low",
                },
            ],
            activities: buildActivities(),
            assets: [
                { code: "BTC", share: 24, value: "27.215", color: "#f59e0b" },
                { code: "GBP", share: 35, value: "£ 147.562,32", color: "#4ade80" },
                { code: "USD", share: 41, value: "$ 133.364,12", color: "#2dd4bf" },
            ],
            monthly: buildMonthly(),
            totalBalance: "$1.42M",
            change: "+12.4%",
        })
    }
}
