const API = "http://localhost:4000";

export async function getEmployees() {
  const res = await fetch(`${API}/employees`);
  if (!res.ok) throw new Error(`GET /employees failed (${res.status})`);
  return res.json();
}
