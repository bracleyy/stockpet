import { Router } from "express";
import { pool } from "../db/pool.js";
import { createCustomerSchema } from "../schemas/customer.js";
import { authorize } from "../middleware/authorize.js";

export const customersRouter = Router();

customersRouter.get("/", authorize("admin", "manager", "seller"), async (_req, res) => {
  const result = await pool.query("SELECT * FROM customers");
  res.json(result.rows);
});

customersRouter.post("/", authorize("admin", "manager", "seller"), async (req, res) => {
  const parsed = createCustomerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid customer data",
        details: parsed.error.flatten(),
      },
    });
  }

  const { full_name, phone, email, notes } = parsed.data;
  const result = await pool.query(
    `INSERT INTO customers (full_name, phone, email, notes)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [full_name, phone, email, notes],
  );
  res.status(201).json(result.rows[0]);
});

customersRouter.get("/:id", authorize("admin", "manager", "seller"), async (req, res) => {
  const { id } = req.params;
  const result = await pool.query("SELECT * FROM customers WHERE id = $1", [id]);
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "Customer not found" });
  }
  res.json(result.rows[0]);
});

customersRouter.patch("/:id", authorize("admin", "manager"), async (req, res) => {
  const { id } = req.params;
  const {
    full_name = null,
    phone = null,
    email = null,
    notes = null,
  } = req.body;

  const result = await pool.query(
    `UPDATE customers SET
      full_name = COALESCE($1, full_name),
      phone = COALESCE($2, phone),
      email = COALESCE($3, email),
      notes = COALESCE($4, notes),
      updated_at = now()
    WHERE id = $5
    RETURNING *`,
    [full_name, phone, email, notes, id],
  );

  if (result.rows.length === 0) {
    return res.status(404).json({ error: "Customer not found" });
  }
  res.json(result.rows[0]);
});

customersRouter.delete("/:id", authorize("admin", "manager"), async (req, res) => {
  const { id } = req.params;
  const result = await pool.query(
    `DELETE FROM customers
     WHERE id = $1
     RETURNING *`,
    [id],
  );

  if (result.rows.length === 0) {
    return res.status(404).json({ error: "Customer not found" });
  }
  res.json(result.rows[0]);
});
