import "dotenv/config";
import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

const categories = ["Food", "Transport", "Shopping", "Bills", "Health", "Education", "Entertainment", "Other"];

app.get("/api/health", (_req, res) => res.json({ status: "ok", message: "Expense Tracker API is running" }));

app.get("/api/expenses", (req, res) => {
  const { month } = req.query;
  let rows;
  if (month && /^\d{4}-\d{2}$/.test(month)) {
    rows = db.prepare("SELECT * FROM expenses WHERE substr(expense_date,1,7)=? ORDER BY expense_date DESC, id DESC").all(month);
  } else {
    rows = db.prepare("SELECT * FROM expenses ORDER BY expense_date DESC, id DESC").all();
  }
  res.json(rows);
});

app.post("/api/expenses", (req, res) => {
  const { title, amount, category, expense_date, note = "" } = req.body;
  if (!title?.trim() || !Number.isFinite(Number(amount)) || Number(amount) <= 0 || !category || !expense_date) {
    return res.status(400).json({ error: "Title, positive amount, category and date are required." });
  }
  if (!categories.includes(category)) return res.status(400).json({ error: "Choose a valid category." });
  const result = db.prepare("INSERT INTO expenses (title,amount,category,expense_date,note) VALUES (?,?,?,?,?)")
    .run(title.trim(), Number(amount), category, expense_date, String(note).trim());
  res.status(201).json(db.prepare("SELECT * FROM expenses WHERE id=?").get(result.lastInsertRowid));
});

app.put("/api/expenses/:id", (req, res) => {
  const { title, amount, category, expense_date, note = "" } = req.body;
  if (!title?.trim() || !Number.isFinite(Number(amount)) || Number(amount) <= 0 || !categories.includes(category) || !expense_date) {
    return res.status(400).json({ error: "Please provide valid expense details." });
  }
  const result = db.prepare("UPDATE expenses SET title=?,amount=?,category=?,expense_date=?,note=? WHERE id=?")
    .run(title.trim(), Number(amount), category, expense_date, String(note).trim(), req.params.id);
  if (!result.changes) return res.status(404).json({ error: "Expense not found." });
  res.json(db.prepare("SELECT * FROM expenses WHERE id=?").get(req.params.id));
});

app.delete("/api/expenses/:id", (req, res) => {
  const result = db.prepare("DELETE FROM expenses WHERE id=?").run(req.params.id);
  if (!result.changes) return res.status(404).json({ error: "Expense not found." });
  res.status(204).end();
});

app.get("/api/export", (_req, res) => {
  const rows = db.prepare("SELECT title,amount,category,expense_date,note FROM expenses ORDER BY expense_date DESC").all();
  const esc = v => `"${String(v ?? "").replaceAll('"','""')}"`;
  const csv = ["Title,Amount,Category,Date,Note", ...rows.map(r => [r.title,r.amount,r.category,r.expense_date,r.note].map(esc).join(","))].join("\n");
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", "attachment; filename=expenses.csv");
  res.send(csv);
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
