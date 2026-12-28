import { Router } from "express";
import { pool } from "../db/pool.js";
import { createCategorySchema } from "../schemas/categorie.js";
import { authorize } from "../middleware/authorize.js";
export const categoriesRouter = Router(); 

categoriesRouter.get("/", authorize("admin", "manager", "seller"), async (_req, res) => {
    const result = await pool.query("SELECT * FROM categories WHERE is_active = true");
    res.json(result.rows);
});
 
categoriesRouter.post("/", authorize("admin", "manager"), async (req, res) => {
    const parsed = createCategorySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid category data",
          details: parsed.error.flatten(),
        },
      });
    }
    const { name } = parsed.data;
    try {
      const result = await pool.query(
        "INSERT INTO categories (name) VALUES ($1) RETURNING *",
        [name],
      );
      res.status(201).json(result.rows[0]);
    } catch (err: unknown) {
      if (err && typeof err === "object" && "code" in err && err.code === "23505") {
        return res.status(409).json({
          error: { code: "CONFLICT", message: "Category name already exists", details: null },
        });
      }
      throw err;
    }
});
categoriesRouter.get("/:id", authorize("admin", "manager", "seller"), async (req , res) =>{
    const{ id } = req.params ;
    const result = await pool.query("SELECT * FROM categories WHERE id = $1 AND is_active = true",[id]);
    if(result.rows.length ===0){
        res.status(404).json({ error : "Categorie not found" });
    }
    else{
        res.json(result.rows[0]);
    }
});
categoriesRouter.patch("/:id" , authorize("admin", "manager"), async (req , res) =>{
    const {id} = req.params;
    const{
        name = null,
    } = req.body;

    const result = await pool.query(
        `UPDATE categories SET
        name = COALESCE($1, name)
        WHERE id = $2
        RETURNING *`,
        [name , id],
    );
    
    if (result.rows.length === 0) {
        return res.status(404).json({ error: "Categorie not found" });
      }
      res.json(result.rows[0]);
    });
categoriesRouter.delete("/:id", authorize("admin", "manager"), async (req, res) => {
  const { id } = req.params;

  const linked = await pool.query(
    `SELECT COUNT(*)::int AS count
     FROM products
     WHERE category_id = $1 AND is_active = true`,
    [id],
  );
  if (linked.rows[0].count > 0) {
    return res.status(409).json({
      error: {
        code: "CATEGORY_HAS_PRODUCTS",
        message: "Cannot delete a category that still has products",
        details: null,
      },
    });
  }

  const result = await pool.query(
    `UPDATE categories
     SET is_active = false
     WHERE id = $1 AND is_active = true
     RETURNING *`,
    [id],
  );
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "Category not found" });
  }
  res.json(result.rows[0]);
});
