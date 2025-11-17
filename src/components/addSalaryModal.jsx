import { useState, useEffect } from "react";

export default function AddSalaryModal({ open, onClose, employees, defaultMonth, onCreate }) {
  const [employeeId, setEmployeeId] = useState("");
  const [month, setMonth] = useState(defaultMonth || "");
  const [gross, setGross] = useState("");
  const [deduction, setDeduction] = useState(0);

  useEffect(() => {
    if (open) {
      setMonth(defaultMonth || "");
      setEmployeeId(employees[0]?._id || "");
      setGross("");
      setDeduction(0);
    }
  }, [open, defaultMonth, employees]);

  if (!open) return null;

  const submit = async (e) => {
    e.preventDefault();
    if (!employeeId || !month || gross === "") return;
    await onCreate({ employeeId, month, gross: Number(gross), deduction: Number(deduction) || 0 });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
         onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <h2 className="text-base font-semibold">Add Salary</h2>
          <button onClick={onClose}
            className="rounded-lg border border-neutral-300 bg-white px-2 py-1 text-xs hover:bg-neutral-50">Close</button>
        </div>

        <form onSubmit={submit} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="text-xs text-neutral-600">Employee</label>
            <select value={employeeId} onChange={e=>setEmployeeId(e.target.value)}
              className="mt-1 h-9 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm shadow-sm">
              {employees.map(e => (
                <option key={e._id} value={e._id}>
                  {e.firstName} {e.lastName} — {e.position}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-neutral-600">Month</label>
            <input type="month" value={month} onChange={e=>setMonth(e.target.value)} required
              className="mt-1 h-9 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm shadow-sm" />
          </div>
          <div>
            <label className="text-xs text-neutral-600">Gross</label>
            <input type="number" min="0" step="1" value={gross} onChange={e=>setGross(e.target.value)} required
              className="mt-1 h-9 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm shadow-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs text-neutral-600">Deduction</label>
            <input type="number" min="0" step="1" value={deduction} onChange={e=>setDeduction(e.target.value)}
              className="mt-1 h-9 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm shadow-sm" />
          </div>
          <div className="sm:col-span-2 mt-2">
            <button className="w-full rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
