import { inject, Injectable } from "@angular/core"
import { map, Observable } from "rxjs"

import { jsonData } from "@core/json-data"
import { PageRequest, Paged } from "@core/types/paged"
import { CreateEmployeeInput, Employee } from "@models/employees/employee.entity"
import { EmployeeRepository } from "@models/employees/employee.repository"
import { EmployeeDto } from "./employee.dto"
import { toEmployee } from "./employee.mapper"

/** Mock paling sederhana: baca public/data/employees.json, pagination & CRUD lokal. */
@Injectable()
export class HttpEmployeeRepository implements EmployeeRepository {
    private readonly source = jsonData<EmployeeDto>("/data/employees.json")

    listPaged(params: PageRequest): Observable<Paged<Employee>> {
        return this.source.list().pipe(
            map((rows) => {
                const query = (params.query ?? "").trim().toLowerCase()
                const filtered = query
                    ? rows.filter(
                          (row) =>
                              row.full_name.toLowerCase().includes(query) ||
                              row.email.toLowerCase().includes(query),
                      )
                    : [...rows]
                const start = (params.page - 1) * params.pageSize
                return {
                    items: filtered.slice(start, start + params.pageSize).map(toEmployee),
                    total: filtered.length,
                    page: params.page,
                    pageSize: params.pageSize,
                }
            }),
        )
    }

    create(input: CreateEmployeeInput): Observable<Employee> {
        const dto: Omit<EmployeeDto, "id"> = {
            full_name: input.name,
            email: input.email,
            role: input.role,
            is_active: true,
            joined_at: new Date().toISOString().slice(0, 10),
        }
        return this.source.create(dto, "emp").pipe(map(toEmployee))
    }

    remove(id: string): Observable<void> {
        return this.source.remove(id)
    }
}
