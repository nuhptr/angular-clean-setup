/** Model murni: bebas Angular/HTTP agar bisa dipakai layer mana pun. */
export type EmployeeRole = "admin" | "manager" | "staff"
export type EmployeeStatus = "active" | "inactive"

export interface Employee {
    readonly id: string
    readonly name: string
    readonly email: string
    readonly role: EmployeeRole
    readonly status: EmployeeStatus
    readonly joinedAt: Date
}

export interface CreateEmployeeInput {
    readonly name: string
    readonly email: string
    readonly role: EmployeeRole
}
