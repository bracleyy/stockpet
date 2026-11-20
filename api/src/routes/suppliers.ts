import { Router } from "express";
import { pool } from "../db/pool.js";
import { createSuppliersSchema } from "../schemas/supplier.js";

export const suppliersRouter = Router();  

suppliersRouter.get("/", async (_req , res) => {
const result = await pool.query("SELECT *FROM suppliers  WHERE is_active = true");
res.json(result.rows)
});

suppliersRouter.post("/", async (req , res) => {
    const parsed = createSuppliersSchema.safeParse(req.body);
    if (!parsed.success){
        return res.status(400).json({
            error: {
                code: "VALIDATION_ERROR",
                message: "Invalid supplier data",
                details: parsed.error.flatten(),
            },
        });
    }
    const {
        name,
        phone,
        email,
        notes,
    } = parsed.data
    
    try{
        const result = await pool.query(
            `INSERT INTO suppliers
            ( name, phone , email, notes)
           VALUES ($1, $2, $3, $4)
           RETURNING *`,
          [ name, phone , email, notes],
        );
        res.status(201).json(result.rows[0]);
    }
    catch (err : unknown){
        if (err && typeof err === "object" && "code" in err && err.code === "23505"){
            return res.status(409).json({
                error: {code : "CONFLICT", message : "SKU already exists", details: null},
            });
        }
        throw err; 
    }
});
suppliersRouter.get("/:id", async (req , res) => {
    const {id} = req.params;
    const result = await pool.query("SELECT * FROM suppliers WHERE id = $1 AND is_active = true ", [id]);
    if(result.rows.length === 0){
        res.status(404).json({error:"Supliers not found"})
    }else 
        res.json(result.rows[0]);
    });
    suppliersRouter.patch("/:id", async (req, res) => {
        const { id } = req.params;
        const {
            name= null,
            phone= null,
            email= null,
            notes  = null,
        } = req.body;
      
        const result = await pool.query(
          `UPDATE  suppliers SET
            name = COALESCE($1, name),
            phone = COALESCE($2, phone),
            email = COALESCE($3, email),
            notes = COALESCE($4, notes),
            updated_at = now()

          WHERE id = $5
          RETURNING *`,
          [name, phone, email, notes, id],
        );
      
        if (result.rows.length === 0) {
          return res.status(404).json({ error: "supplier not found" });
        }
        res.json(result.rows[0]);
      });
      suppliersRouter.delete("/:id", async (req, res) => {
        const { id } = req.params;
        const result = await pool.query(
          `UPDATE  suppliers
           SET is_active = false, updated_at = now()
           WHERE id = $1 AND is_active = true
           RETURNING *`,
          [id],
        );
      
        if (result.rows.length === 0) {
          return res.status(404).json({ error: "supplier not found" });
        }
        res.json(result.rows[0]);
      });