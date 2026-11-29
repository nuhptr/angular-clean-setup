import { Employee, EmployeeRole } from "@models/employees/employee.entity"
import { EmployeeDto } from "./employee.dto"

const ROLES: readonly EmployeeRole[] = ["admin", "manager", "staff"]

function toRole(value: string): EmployeeRole {
    return ROLES.find((role) => role === value) ?? "staff"
}

/** Satu tempat untuk menyeragamkan bentuk API menjadi bentuk domain. */
export function toEmployee(dto: EmployeeDto): Employee {
    return {
        id: dto.id,
        name: dto.full_name,
        email: dto.email,
        role: toRole(dto.role),
        status: dto.is_active ? "active" : "inactive",
        joinedAt: new Date(dto.joined_at),
    }
}
