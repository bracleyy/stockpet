import { Router } from "express";
import { pool } from "../db/pool.js";
import { createProductSchema } from "../schemas/product.js";

export const productsRouter = Router();

productsRouter.get("/", async (req, res) => {
  const page = Number(req.query.page) || 1;
  const pageSize = Math.min(Number(req.query.pageSize) || 20, 100);
  const offset = (page - 1) * pageSize;

  const conditions: string[] = [];
  const params: unknown[] = [];
  let i = 1;

  if (req.query.is_active === "all") {
    // no is_active filter
  } else if (req.query.is_active === "false") {
    conditions.push("is_active = false");
  } else {
    conditions.push("is_active = true");
  }

  if (typeof req.query.q === "string" && req.query.q.trim() !== "") {
    conditions.push(`name ILIKE $${i}`);
    params.push(`%${req.query.q.trim()}%`);
    i += 1;
  }

  if (typeof req.query.category_id === "string" && req.query.category_id !== "") {
    conditions.push(`category_id = $${i}`);
    params.push(req.query.category_id);
    i += 1;
  }

  if (req.query.low_stock === "true") {
    conditions.push(`(
      SELECT COALESCE(SUM(sm.quantity), 0)
      FROM stock_movements sm
      WHERE sm.product_id = products.id
    ) <= products.low_stock_threshold`);
  }

  const where =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const allowedSorts: Record<string, string> = {
    name: "name",
    sale_price_cents: "sale_price_cents",
    purchase_price_cents: "purchase_price_cents",
    created_at: "created_at",
  };

  let orderBy = "created_at DESC";
  const sortRaw = typeof req.query.sort === "string" ? req.query.sort : "";
  if (sortRaw) {
    const descending = sortRaw.startsWith("-");
    const key = descending ? sortRaw.slice(1) : sortRaw;
    const column = allowedSorts[key];

    if (!column) {
      return res.status(400).json({
        error: {
          code: "INVALID_SORT",
          message: "Sort field not allowed",
          details: null,
        },
      });
    }

    orderBy = `${column} ${descending ? "DESC" : "ASC"}`;
  }

  const listParams = [...params, pageSize, offset];
  const result = await pool.query(
    `SELECT * FROM products
     ${where}
     ORDER BY ${orderBy}
     LIMIT $${i} OFFSET $${i + 1}`,
    listParams,
  );

  const countResult = await pool.query(
    `SELECT COUNT(*)::int AS total
     FROM products
     ${where}`,
    params,
  );

  res.json({
    items: result.rows,
    total: countResult.rows[0].total,
    page,
    pageSize,
  });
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