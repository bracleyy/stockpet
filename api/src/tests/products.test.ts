import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "../app.js";
import { pool } from "../db/pool.js";
import { loginAsAdmin, loginAsSeller, bearer } from "./helpers/auth.js";

describe("GET /products", () => {
    it("hides purchase price from sellers", async () => {
        const app = createApp();
        const token = await loginAsSeller(app);
        const res = await request(app).get("/products").set(bearer(token));
    
        expect(res.status).toBe(200);
        expect(res.body.items.length).toBeGreaterThan(0);
        for (const product of res.body.items) {
            expect(product.purchase_price_cents).toBeUndefined();
          }
      });
      it("forbids sellers from sorting by purchase price", async () => {
        const app = createApp();
        const token = await loginAsSeller(app);
        const res = await request(app).get("/products?sort=purchase_price_cents").set(bearer(token));

        expect(res.status).toBe(403);
    });
  it("returns status ok", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const res = await request(app).get("/products").set(auth);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.items)).toBe(true);
    expect(res.body.items.length).toBeGreaterThan(0);
    expect(res.body.total).toBeGreaterThan(0);
    expect(res.body.page).toBe(1);
    expect(res.body.pageSize).toBe(20);
  });

  it("caps pageSize at 100", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const res = await request(app).get("/products?pageSize=100000").set(auth);
    expect(res.status).toBe(200);
    expect(res.body.pageSize).toBe(100);
    expect(res.body.items.length).toBeLessThanOrEqual(100);
  });

  it("searches products by name", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const cat = await pool.query("SELECT id FROM categories LIMIT 1");
    const uniqueName = `SearchMe-${Date.now()}`;

    await request(app)
      .post("/products")
      .set(auth)
      .send({
        sku: `SEARCH-${Date.now()}`,
        name: uniqueName,
        category_id: cat.rows[0].id,
        purchase_price_cents: 1000,
        sale_price_cents: 2000,
      });

    const res = await request(app).get(`/products?q=${uniqueName}`).set(auth);
    expect(res.status).toBe(200);
    expect(res.body.items.length).toBeGreaterThan(0);
    for (const product of res.body.items) {
      expect(product.name).toContain("SearchMe-");
    }
  });

  it("filters products by category_id", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const cat = await pool.query(
      "SELECT id FROM categories WHERE name = 'Jouets' LIMIT 1",
    );
    const categoryId = cat.rows[0].id;

    const res = await request(app)
      .get(`/products?category_id=${categoryId}`)
      .set(auth);
    expect(res.status).toBe(200);
    expect(res.body.items.length).toBeGreaterThan(0);
    for (const product of res.body.items) {
      expect(product.category_id).toBe(categoryId);
    }
  });

  it("filters low stock products", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const res = await request(app).get("/products?low_stock=true").set(auth);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.items)).toBe(true);
  });

  it("sorts products by name", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const res = await request(app).get("/products?sort=name").set(auth);
    expect(res.status).toBe(200);
    expect(res.body.items.length).toBeGreaterThan(0);
  });

  it("rejects invalid sort field", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const res = await request(app).get("/products?sort=not_allowed").set(auth);
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("INVALID_SORT");
  });

  it("creates a new product", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const cat = await pool.query("SELECT id FROM categories LIMIT 1");
    const categoryId = cat.rows[0].id;
    const sku = `TEST-${Date.now()}`;

    const res = await request(app)
      .post("/products")
      .set(auth)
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
    const auth = bearer(await loginAsAdmin(app));
    const list = await request(app).get("/products").set(auth);
    const id = list.body.items[0].id;

    const res = await request(app).get(`/products/${id}`).set(auth);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(id);
  });

  it("returns 404 when product does not exist", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const res = await request(app)
      .get("/products/00000000-0000-0000-0000-000000000000")
      .set(auth);
    expect(res.status).toBe(404);
  });

  it("updates a product", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const list = await request(app).get("/products").set(auth);
    const id = list.body.items[0].id;

    const res = await request(app)
      .patch(`/products/${id}`)
      .set(auth)
      .send({ name: "nom modifie" });

    expect(res.status).toBe(200);
    expect(res.body.name).toBe("nom modifie");
  });

  it("soft deletes a product", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const list = await request(app).get("/products").set(auth);
    const id = list.body.items[0].id;

    const del = await request(app).delete(`/products/${id}`).set(auth);
    expect(del.status).toBe(200);

    const again = await request(app).get(`/products/${id}`).set(auth);
    expect(again.status).toBe(404);
  });
});

it("rejects product without name", async () => {
  const app = createApp();
  const auth = bearer(await loginAsAdmin(app));
  const cat = await pool.query("SELECT id FROM categories LIMIT 1");

  const res = await request(app)
    .post("/products")
    .set(auth)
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
  const auth = bearer(await loginAsAdmin(app));
  const cat = await pool.query("SELECT id FROM categories LIMIT 1");

  const res = await request(app)
    .post("/products")
    .set(auth)
    .send({
      sku: `TEST-${Date.now()}`,
      name: "x",
      category_id: cat.rows[0].id,
      purchase_price_cents: -1,
      sale_price_cents: 2000,
    });

  expect(res.status).toBe(400);
});
