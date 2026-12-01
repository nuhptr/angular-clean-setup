import { TestBed } from "@angular/core/testing"
import { of, throwError } from "rxjs"
import { vi } from "vitest"

import { PageRequest } from "@core/types/paged"
import { Employee } from "@models/employees/employee.entity"
import { EMPLOYEE_REPOSITORY, EmployeeRepository } from "@models/employees/employee.repository"
import { EmployeeViewModel } from "./employee.viewmodel"

const SAMPLE_EMPLOYEES: readonly Employee[] = [
    {
        id: "emp-1",
        name: "Rina Kusuma",
        email: "rina@example.com",
        role: "manager",
        status: "active",
        joinedAt: new Date("2025-01-15"),
    },
    {
        id: "emp-2",
        name: "Budi Santoso",
        email: "budi@example.com",
        role: "staff",
        status: "active",
        joinedAt: new Date("2025-03-10"),
    },
]

describe("EmployeeViewModel", () => {
    let vm: EmployeeViewModel
    let repo: EmployeeRepository

    beforeEach(() => {
        repo = {
            listPaged: vi.fn((params: PageRequest) =>
                of({
                    items: SAMPLE_EMPLOYEES,
                    total: 4,
                    page: params.page,
                    pageSize: params.pageSize,
                }),
            ),
            create: vi.fn(() => of(SAMPLE_EMPLOYEES[0])),
            remove: vi.fn(() => of(undefined)),
        }

        TestBed.configureTestingModule({
            providers: [EmployeeViewModel, { provide: EMPLOYEE_REPOSITORY, useValue: repo }],
        })

        vm = TestBed.inject(EmployeeViewModel)
    })

    it("should load paged employees and compute totalPages", () => {
        vm.load()

        expect(vm.employees()).toEqual(SAMPLE_EMPLOYEES)
        expect(vm.total()).toBe(4)
        expect(vm.totalPages()).toBe(2)
        expect(vm.loading()).toBe(false)
        expect(vm.error()).toBeNull()
    })

    it("should reset page to 1 when query changes", () => {
        vm.load()
        vm.setPage(2)
        expect(vm.page()).toBe(2)

        vm.setQuery("rina")
        expect(vm.page()).toBe(1)
        expect(vm.query()).toBe("rina")
        expect(repo.listPaged).toHaveBeenLastCalledWith({
            page: 1,
            pageSize: 2,
            query: "rina",
        })
    })

    it("should expose fallback error message when load fails", () => {
        vi.mocked(repo.listPaged).mockReturnValueOnce(throwError(() => new Error("Network down")))

        vm.load()

        expect(vm.loading()).toBe(false)
        expect(vm.error()).toBe("Gagal memuat data karyawan.")
    })
})
