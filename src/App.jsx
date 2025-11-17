import { useEffect, useMemo, useState } from "react";
import EmployeesTable from "./components/EmployeesTable";
import SalariesTable from "./components/SalariesTable";
import AddEmployeeModal from "./components/AddEmployeeModal";
import AddSalaryModal from "./components/AddSalaryModal";
import { departments } from "./data/seed";
import { money } from "./utils/format";
import { fetchEmployees, createEmployee, fetchSalaries, createSalary, deleteSalary } from "./api";

export default function App() {
  const [showAddEmp, setShowAddEmp] = useState(false);
  const [showAddSal, setShowAddSal] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [salaries, setSalaries] = useState([]);
  const [loadingEmp, setLoadingEmp] = useState(true);
  const [loadingSal, setLoadingSal] = useState(true);
  const [error, setError] = useState("");
  const [month, setMonth] = useState("2025-10");
  const [query, setQuery] = useState("");

  // helpers
  const loadEmployees = async () => {
    setLoadingEmp(true);
    try { setEmployees(await fetchEmployees()); }
    catch (e) { setError(e.message || "Error loading employees"); }
    finally { setLoadingEmp(false); }
  };

  const loadSalaries = async (m = month) => {
    setLoadingSal(true);
    try { setSalaries(await fetchSalaries(m)); }
    catch (e) { setError(e.message || "Error loading salaries"); }
    finally { setLoadingSal(false); }
  };

  useEffect(() => { loadEmployees(); }, []);
  useEffect(() => { loadSalaries(month); }, [month]);

  const filteredEmployees = useMemo(() => {
    const q = query.toLowerCase();
    return employees.filter((e) =>
      `${e.firstName} ${e.lastName} ${e.position} ${
        departments[e.departmentCode]?.name || e.departmentCode
      }`.toLowerCase().includes(q)
    );
  }, [employees, query]);

  const kpi = useMemo(() => {
    const gross = salaries.reduce((a, r) => a + (r.gross || 0), 0);
    const deduct = salaries.reduce((a, r) => a + (r.deduction || 0), 0);
    const net = gross - deduct;
    const depts = new Set(employees.map((e) => e.departmentCode));
    return { employees: employees.length, departments: depts.size, gross: money(gross), net: money(net) };
  }, [employees, salaries]);

  const addEmployee = async (payload) => {
    try {
      const { employee } = await createEmployee(payload);
      setEmployees((prev) => [...prev, employee]);
    } catch (e) { alert(e.message || "Failed to add employee"); }
  };

  const addSalary = async ({ employeeId, month, gross, deduction }) => {
    try {
      await createSalary({ employeeId, month, gross, deduction });
      await loadSalaries(month);
    } catch (e) { alert(e.message || "Failed to add salary"); }
  };

  const removeSalary = async (id) => {
    if (!confirm("Delete this salary row?")) return;
    try {
      await deleteSalary(id);
      await loadSalaries(month);
    } catch (e) { alert(e.message || "Failed to delete salary"); }
  };

  const exportCSV = () => {
    // join salaries (current month) with employee names/departments
    const head = ["EmployeeId","FirstName","LastName","Department","Month","Gross","Deduction","Net"];
    const rows = salaries.map((s) => {
      const emp = employees.find(e => String(e._id) === String(s.employeeId));
      const first = emp?.firstName ?? "";
      const last  = emp?.lastName ?? "";
      const dept  = emp ? (departments[emp.departmentCode]?.name ?? emp.departmentCode) : "";
      const net = (s.gross || 0) - (s.deduction || 0);
      return [s.employeeId, first, last, dept, s.month, s.gross || 0, s.deduction || 0, net];
    });
    const csv = [head, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `salary-report-${month}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 text-white">
                <span className="text-xs font-semibold">EP</span>
              </div>
              <h1 className="text-sm font-semibold tracking-tight">Employee Payroll Management</h1>
            </div>
            <button
              onClick={() => setShowAddEmp(true)}
              className="inline-flex items-center rounded-xl border border-neutral-300 bg-white px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-neutral-50">
              Add Employee
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPIs */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-neutral-500">Total Employees</p>
            <p className="mt-1 text-2xl font-semibold">{kpi.employees}</p>
          </article>
          <article className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-neutral-500">Departments</p>
            <p className="mt-1 text-2xl font-semibold">{kpi.departments}</p>
          </article>
          <article className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-neutral-500">Current Month Gross</p>
            <p className="mt-1 text-2xl font-semibold">{kpi.gross}</p>
          </article>
          <article className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-neutral-500">Current Month Net</p>
            <p className="mt-1 text-2xl font-semibold">{kpi.net}</p>
          </article>
        </section>

        {(loadingEmp || loadingSal) && <p className="mt-6 text-sm text-neutral-600">Loading data…</p>}
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

        {!loadingEmp && (
          <section id="employees">
            <EmployeesTable
              employees={filteredEmployees}
              onOpenAdd={() => setShowAddEmp(true)}
              onSearch={(q) => setQuery(q)}
            />
          </section>
        )}

        {!loadingSal && (
          <section id="salaries">
            <SalariesTable
              employees={employees}
              salaries={salaries}
              month={month}
              onChangeMonth={setMonth}
              onOpenAdd={() => setShowAddSal(true)}
              onDelete={removeSalary}
              onExport={exportCSV}
            />
          </section>
        )}
      </main>

      {/* Modals */}
      <AddEmployeeModal open={showAddEmp} onClose={() => setShowAddEmp(false)} onAdd={addEmployee} />
      <AddSalaryModal
        open={showAddSal}
        onClose={() => setShowAddSal(false)}
        employees={employees}
        defaultMonth={month}
        onCreate={addSalary}
      />
    </div>
  );
}
