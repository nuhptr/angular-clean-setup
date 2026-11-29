import { Injectable } from "@angular/core"
import { Observable, of } from "rxjs"

import { CreateEmployeeInput, Employee } from "../models/employee.entity"
import { EmployeeRepository } from "../models/employee.repository"
import { EmployeeDto } from "./employee.dto"
import { toEmployee } from "./employee.mapper"

/** Implementasi sementara; ganti dengan HttpEmployeeRepository lewat provider route. */
@Injectable()
export class InMemoryEmployeeRepository implements EmployeeRepository {
    private readonly records: EmployeeDto[] = [
        {
            id: "emp-1",
            full_name: "Rina Kartika",
            email: "rina@example.com",
            role: "manager",
            is_active: true,
            joined_at: "2024-01-15",
        },
        {
            id: "emp-2",
            full_name: "Bagas Pratama",
            email: "bagas@example.com",
            role: "staff",
            is_active: true,
            joined_at: "2024-03-02",
        },
        {
            id: "emp-3",
            full_name: "Sinta Dewi",
            email: "sinta@example.com",
            role: "admin",
            is_active: false,
            joined_at: "2023-11-20",
        },
    ]

    private sequence = 4

    list(): Observable<readonly Employee[]> {
        return of(this.records.map(toEmployee))
    }

    create(input: CreateEmployeeInput): Observable<Employee> {
        const dto: EmployeeDto = {
            id: `emp-${this.sequence++}`,
            full_name: input.name,
            email: input.email,
            role: input.role,
            is_active: true,
            joined_at: new Date().toISOString().slice(0, 10),
        }
        this.records.push(dto)
        return of(toEmployee(dto))
    }

    remove(id: string): Observable<void> {
        const index = this.records.findIndex((record) => record.id === id)
        if (index >= 0) {
            this.records.splice(index, 1)
        }
        return of(undefined)
    }
}
