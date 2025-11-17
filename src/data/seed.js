export const departments = {
  HR:  { code: "HR",  name: "Human Resources" },
  FIN: { code: "FIN", name: "Finance" },
  IT:  { code: "IT",  name: "Information Tech" },
};

export const initialEmployees = [
  { employeeNumber: 1, firstName: "Alice", lastName: "Mukamana", position: "HR Officer",       departmentCode: "HR",  hiredDate: "2023-03-01" },
  { employeeNumber: 2, firstName: "John",  lastName: "Nkurunziza", position: "Accountant",     departmentCode: "FIN", hiredDate: "2022-11-10" },
  { employeeNumber: 3, firstName: "Eric",  lastName: "Habimana",   position: "IT Technician",  departmentCode: "IT",  hiredDate: "2024-01-05" },
];

export const initialSalaries = [
  { employeeNumber: 1, month: "2025-10", gross:  850000, deduction: 25000 },
  { employeeNumber: 2, month: "2025-10", gross:  950000, deduction: 30000 },
  { employeeNumber: 3, month: "2025-10", gross: 1050000, deduction: 35000 },
];
