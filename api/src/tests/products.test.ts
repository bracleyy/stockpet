import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "../app.js";
import { pool } from "../db/pool.js";

describe("GET /products", () => {
  it("returns status ok", async () => {
    const app = createApp();
    const res = await request(app).get("/products");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
  it("creates a new product", async () => {
    const app = createApp();
  
    const cat = await pool.query("SELECT id FROM categories LIMIT 1");
    const categoryId = cat.rows[0].id;
  
    const sku = `TEST-${Date.now()}`;

    const res = await request(app)
      .post("/products")
      .send({
        sku,
        name: "produit test",
        category_id: categoryId,
        purchase_price_cents: 1000,
        sale_price_cents: 2000,
        low_stock_threshold: 5,
      });
    
    expect(res.status).toBe(201);
    expect(res.body.sku).toBe(sku);
  });
  
  it("returns one product by id", async () => {
    const app = createApp();
    const list = await request(app).get("/products");
    const id = list.body[0].id;
  
    const res = await request(app).get(`/products/${id}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(id);
  });
  
  it("returns 404 when product does not exist", async () => {
    const app = createApp();
    const res = await request(app).get(
      "/products/00000000-0000-0000-0000-000000000000",
    );
    expect(res.status).toBe(404);
  });
  it("updates a product", async () => {
    const app = createApp();
    const list = await request(app).get("/products");
    const id = list.body[0].id;
  
    const res = await request(app)
      .patch(`/products/${id}`)
      .send({ name: "nom modifie" });
  
    expect(res.status).toBe(200);
    expect(res.body.name).toBe("nom modifie");
  });
  it("soft deletes a product", async () => {
    const app = createApp();
    const list = await request(app).get("/products");
    const id = list.body[0].id;
  
    const del = await request(app).delete(`/products/${id}`);
    expect(del.status).toBe(200);
  
    const again = await request(app).get(`/products/${id}`);
    expect(again.status).toBe(404);
  });  
});
it("rejects product without name", async () => {
    const app = createApp();
    const cat = await pool.query("SELECT id FROM categories LIMIT 1");
  
    const res = await request(app)
      .post("/products")
      .send({
        sku: `TEST-${Date.now()}`,
        category_id: cat.rows[0].id,
        purchase_price_cents: 1000,
        sale_price_cents: 2000,
      });
  
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });
  
  it("rejects negative price", async () => {
    const app = createApp();
    const cat = await pool.query("SELECT id FROM categories LIMIT 1");
  
    const res = await request(app)
      .post("/products")
      .send({
        sku: `TEST-${Date.now()}`,
        name: "x",
        category_id: cat.rows[0].id,
        purchase_price_cents: -1,
        sale_price_cents: 2000,
      });
  
    expect(res.status).toBe(400);
  });