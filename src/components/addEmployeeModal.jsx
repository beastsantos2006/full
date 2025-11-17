import { useState } from "react";
import { departments } from "../data/seed";

export default function AddEmployeeModal({ open, onClose, onAdd }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [position, setPosition] = useState("");
  const [departmentCode, setDepartmentCode] = useState("HR");
  const [hiredDate, setHiredDate] = useState("");

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ firstName, lastName, position, departmentCode, hiredDate });
    setFirstName("");
    setLastName("");
    setPosition("");
    setDepartmentCode("HR");
    setHiredDate("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <h2 className="text-base font-semibold">Add Employee</h2>
          <button
            onClick={onClose}
            className="rounded-lg border border-neutral-300 bg-white px-2 py-1 text-xs hover:bg-neutral-50"
          >
            Close
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          <div>
            <label className="text-xs text-neutral-600">First name</label>
            <input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              className="mt-1 h-9 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm shadow-sm"
            />
          </div>
          <div>
            <label className="text-xs text-neutral-600">Last name</label>
            <input
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              className="mt-1 h-9 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm shadow-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs text-neutral-600">Position</label>
            <input
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              required
              className="mt-1 h-9 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm shadow-sm"
            />
          </div>
          <div>
            <label className="text-xs text-neutral-600">Department</label>
            <select
              value={departmentCode}
              onChange={(e) => setDepartmentCode(e.target.value)}
              className="mt-1 h-9 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm shadow-sm"
            >
              {Object.values(departments).map((d) => (
                <option key={d.code} value={d.code}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-neutral-600">Hired date</label>
            <input
              type="date"
              value={hiredDate}
              onChange={(e) => setHiredDate(e.target.value)}
              required
              className="mt-1 h-9 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm shadow-sm"
            />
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
