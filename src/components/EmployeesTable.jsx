import { departments } from "../data/seed";

export default function EmployeesTable({ employees, onOpenAdd, onSearch }) {
  return (
    <section className="mt-10">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">Employees</h2>
          <p className="text-sm text-neutral-600">Quick list.</p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="search"
            placeholder="Search…"
            onChange={(e) => onSearch(e.target.value)}
            className="h-9 w-56 rounded-xl border border-neutral-300 bg-white px-3 text-sm shadow-sm focus:outline-none"
          />
          <button
            onClick={onOpenAdd}
            className="rounded-xl border border-neutral-300 bg-white px-3 py-1.5 text-sm shadow-sm hover:bg-neutral-50"
          >
            Add Employee
          </button>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-neutral-200 bg-neutral-50 text-neutral-600">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Position</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Hired</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {employees.map((e) => (
              <tr key={e.employeeNumber}>
                <td className="px-4 py-3 text-neutral-600">{e.employeeNumber}</td>
                <td className="px-4 py-3">
                  {e.firstName} {e.lastName}
                </td>
                <td className="px-4 py-3">{e.position}</td>
                <td className="px-4 py-3">
                  {departments[e.departmentCode]?.name ?? e.departmentCode}
                </td>
                <td className="px-4 py-3">{e.hiredDate}</td>
                <td className="px-4 py-3 text-right">
                  <button className="rounded-lg border border-neutral-300 bg-white px-2 py-1 text-xs hover:bg-neutral-50">
                    Details
                  </button>
                </td>
              </tr>
            ))}
            {employees.length === 0 && (
              <tr>
                <td colSpan="6" className="px-4 py-6 text-center text-neutral-500">
                  No employees found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
