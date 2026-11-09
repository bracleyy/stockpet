import { Router } from "express";
import { pool } from "../db/pool.js";
import { createProductSchema } from "../schemas/product.js";

export const productsRouter = Router();

productsRouter.get("/", async (_req, res) => {
  const result = await pool.query( "SELECT * FROM products WHERE is_active = true");
  res.json(result.rows);
});
productsRouter.post("/", async (req, res) => {
    const parsed = createProductSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid product data",
          details: parsed.error.flatten(),
        },
      });
    }
  
    const {
      sku,
      name,
      category_id,
      purchase_price_cents,
      sale_price_cents,
      low_stock_threshold,
    } = parsed.data;
  
    try {
      const result = await pool.query(
        `INSERT INTO products
          (sku, name, category_id, purchase_price_cents, sale_price_cents, low_stock_threshold)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
        [sku, name, category_id, purchase_price_cents, sale_price_cents, low_stock_threshold],
      );
      res.status(201).json(result.rows[0]);
    } catch (err: unknown) {
      if (err && typeof err === "object" && "code" in err && err.code === "23505") {
        return res.status(409).json({
          error: { code: "CONFLICT", message: "SKU already exists", details: null },
        });
      }
      throw err;
    }
  });
productsRouter.get("/:id", async (req, res) => {
  const { id } = req.params;
  const result = await pool.query("SELECT * FROM products WHERE id = $1 AND is_active = true", [id]);
  if (result.rows.length === 0) {
    res.status(404).json({ error: "Product not found" });
  } else {
    res.json(result.rows[0]);
  }
});
productsRouter.patch("/:id", async (req, res) => {
    const { id } = req.params;
    const {
      name = null,
      category_id = null,
      purchase_price_cents = null,
      sale_price_cents = null,
      low_stock_threshold = null,
    } = req.body;
  
    const result = await pool.query(
      `UPDATE products SET
        name = COALESCE($1, name),
        category_id = COALESCE($2, category_id),
        purchase_price_cents = COALESCE($3, purchase_price_cents),
        sale_price_cents = COALESCE($4, sale_price_cents),
        low_stock_threshold = COALESCE($5, low_stock_threshold),
        updated_at = now()
      WHERE id = $6
      RETURNING *`,
      [name, category_id, purchase_price_cents, sale_price_cents, low_stock_threshold, id],
    );
  
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(result.rows[0]);
  });
  
  productsRouter.delete("/:id", async (req, res) => {
    const { id } = req.params;
    const result = await pool.query(
      `UPDATE products
       SET is_active = false, updated_at = now()
       WHERE id = $1 AND is_active = true
       RETURNING *`,
      [id],
    );
  
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(result.rows[0]);
  });