import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// --- Mongo connection ---
mongoose
  .connect("mongodb://127.0.0.1:27017/epms", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("Mongo connection error:", err));

// --- Schemas ---
const employeeSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName:  { type: String, required: true },
  position:  { type: String, required: true },
  departmentCode: { type: String, required: true },
  hiredDate: { type: String, required: true }, // "YYYY-MM-DD"
});

const Employee = mongoose.model("Employee", employeeSchema);

const salarySchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  month: { type: String, required: true }, // "YYYY-MM"
  gross: { type: Number, required: true },
  deduction: { type: Number, default: 0 },
});
const Salary = mongoose.model("Salary", salarySchema);

// --- Helpers ---
const isId = (v) => mongoose.isValidObjectId(v);

// --- Employees ---
app.get("/employees", async (_req, res) => {
  const rows = await Employee.find().lean();
  res.json(rows);
});

app.post("/employees", async (req, res) => {
  try {
    const doc = new Employee(req.body);
    await doc.save();
    res.json({ success: true, employee: doc });
  } catch (e) {
    res.status(400).json({ success: false, error: e.message });
  }
});

app.put("/employees/:id", async (req, res) => {
  const { id } = req.params;
  if (!isId(id)) return res.status(400).json({ success: false, error: "Invalid employee id" });
  const updated = await Employee.findByIdAndUpdate(id, req.body, { new: true });
  res.json({ success: true, employee: updated });
});

app.delete("/employees/:id", async (req, res) => {
  const { id } = req.params;
  if (!isId(id)) return res.status(400).json({ success: false, error: "Invalid employee id" });
  await Salary.deleteMany({ employeeId: id }); // cascade
  await Employee.findByIdAndDelete(id);
  res.json({ success: true });
});

// --- Salaries ---
app.get("/salaries", async (req, res) => {
  const { month } = req.query;
  const query = month ? { month } : {};
  const rows = await Salary.find(query).lean();
  res.json(rows);
});

app.post("/salaries", async (req, res) => {
  try {
    const { employeeId, month, gross, deduction = 0 } = req.body || {};
    if (!employeeId || !isId(employeeId))
      return res.status(400).json({ success: false, error: "Invalid or missing employeeId (_id)" });
    if (!month || gross == null)
      return res.status(400).json({ success: false, error: "month and gross are required" });
    const doc = new Salary({ employeeId, month, gross, deduction });
    await doc.save();
    res.json({ success: true, salary: doc });
  } catch (e) {
    res.status(400).json({ success: false, error: e.message });
  }
});

app.put("/salaries/:id", async (req, res) => {
  const { id } = req.params;
  if (!isId(id)) return res.status(400).json({ success: false, error: "Invalid salary id" });
  const updated = await Salary.findByIdAndUpdate(id, req.body, { new: true });
  res.json({ success: true, salary: updated });
});

app.delete("/salaries/:id", async (req, res) => {
  const { id } = req.params;
  if (!isId(id)) return res.status(400).json({ success: false, error: "Invalid salary id" });
  await Salary.findByIdAndDelete(id);
  res.json({ success: true });
});

// --- Start ---
app.listen(4000, () => console.log("🚀 API http://localhost:4000"));
