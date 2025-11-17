const API = "http://localhost:4000";

/* Employees */
export async function fetchEmployees() {
  const r = await fetch(`${API}/employees`);
  if (!r.ok) throw new Error("Failed to load employees");
  return r.json();
}
export async function createEmployee(payload) {
  const r = await fetch(`${API}/employees`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error("Failed to create employee");
  return r.json();
}

/* Salaries */
export async function fetchSalaries(month) {
  const url = month ? `${API}/salaries?month=${encodeURIComponent(month)}` : `${API}/salaries`;
  const r = await fetch(url);
  if (!r.ok) throw new Error("Failed to load salaries");
  return r.json();
}
export async function createSalary(payload) {
  const r = await fetch(`${API}/salaries`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error("Failed to create salary");
  return r.json();
}
export async function deleteSalary(id) {
  const r = await fetch(`${API}/salaries/${id}`, { method: "DELETE" });
  if (!r.ok) throw new Error("Failed to delete salary");
  return r.json();
}
