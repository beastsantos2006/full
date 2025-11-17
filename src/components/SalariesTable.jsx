import { useMemo } from "react";
import { money } from "../utils/format";
import { departments } from "../data/seed";

export default function SalariesTable({ employees, salaries, month, onChangeMonth, onOpenAdd, onDelete, onExport }) {
  const rows = useMemo(() => {
    return salaries
      .filter((s) => s.month === month)
      .map((s) => {
        const emp = employees.find((e) => String(e._id) === String(s.employeeId));
        const net = (s.gross || 0) - (s.deduction || 0);
        return {
          _id: s._id,
          employeeId: s.employeeId,
          name: emp ? `${emp.firstName} ${emp.lastName}` : "-",
          department: emp ? (departments[emp.departmentCode]?.name ?? emp.departmentCode) : "-",
          gross: s.gross || 0,
          deduction: s.deduction || 0,
          net,
        };
      });
  }, [employees, salaries, month]);

  const totals = rows.reduce((a, r) => {
    a.gross += r.gross; a.deduction += r.deduction; a.net += r.net; return a;
  }, { gross: 0, deduction: 0, net: 0 });

  return (
    <section className="mt-10">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">Monthly Salaries</h2>
          <p className="text-sm text-neutral-600">{month}</p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="month"
            value={month}
            onChange={(e) => onChangeMonth(e.target.value)}
            className="h-9 rounded-xl border border-neutral-300 bg-white px-3 text-sm shadow-sm"
          />
          <button
            onClick={onOpenAdd}
            className="rounded-xl border border-neutral-300 bg-white px-3 py-1.5 text-sm shadow-sm hover:bg-neutral-50">
            Add Salary
          </button>
          <button
            onClick={onExport}
            className="rounded-xl bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-neutral-800">
            Export CSV
          </button>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-neutral-200 bg-neutral-50 text-neutral-600">
            <tr>
              <th className="px-4 py-3">Emp</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Gross</th>
              <th className="px-4 py-3">Deduction</th>
              <th className="px-4 py-3">Net</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {rows.map((r) => (
              <tr key={r._id}>
                <td className="px-4 py-3 text-neutral-600">{String(r.employeeId).slice(-6)}</td>
                <td className="px-4 py-3">{r.name}</td>
                <td className="px-4 py-3">{r.department}</td>
                <td className="px-4 py-3">{money(r.gross)}</td>
                <td className="px-4 py-3">{money(r.deduction)}</td>
                <td className="px-4 py-3 font-medium">{money(r.net)}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => onDelete(r._id)}
                    className="rounded-lg border border-red-200 bg-white px-2 py-1 text-xs text-red-600 hover:bg-red-50">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan="7" className="px-4 py-6 text-center text-neutral-500">
                No salary rows for {month}.
              </td></tr>
            )}
          </tbody>
          <tfoot className="bg-neutral-50">
            <tr>
              <td colSpan="3" className="px-4 py-3 text-right font-medium">Totals</td>
              <td className="px-4 py-3 font-semibold">{money(totals.gross)}</td>
              <td className="px-4 py-3 font-semibold">{money(totals.deduction)}</td>
              <td className="px-4 py-3 font-semibold">{money(totals.net)}</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
