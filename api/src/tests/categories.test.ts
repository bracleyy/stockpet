import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "../app.js";
import { pool } from "../db/pool.js";
import { loginAsAdmin, bearer } from "./helpers/auth.js";

describe("categories", () => {
  it("returns status ok", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const res = await request(app).get("/categories").set(auth);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("creates a new categorie", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const name = `TEST-${Date.now()}`;
    const res = await request(app).post("/categories").set(auth).send({ name });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe(name);
  });

  it("returns one categorie by id", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const list = await request(app).get("/categories").set(auth);
    const id = list.body[0].id;

    const res = await request(app).get(`/categories/${id}`).set(auth);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(id);
  });

  it("returns 404 when categorie does not exist", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const res = await request(app)
      .get("/categories/00000000-0000-0000-0000-000000000000")
      .set(auth);
    expect(res.status).toBe(404);
  });

  it("updates a categorie", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const created = await request(app)
      .post("/categories")
      .set(auth)
      .send({ name: `RENAME-${Date.now()}` });
    const id = created.body.id;
    const name = `nom-modifie-${Date.now()}`;

    const res = await request(app)
      .patch(`/categories/${id}`)
      .set(auth)
      .send({ name });

    expect(res.status).toBe(200);
    expect(res.body.name).toBe(name);
  });

  it("soft deletes a categorie without products", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const created = await request(app)
      .post("/categories")
      .set(auth)
      .send({ name: `EMPTY-${Date.now()}` });
    const id = created.body.id;

    const del = await request(app).delete(`/categories/${id}`).set(auth);
    expect(del.status).toBe(200);

    const again = await request(app).get(`/categories/${id}`).set(auth);
    expect(again.status).toBe(404);
  });

  it("rejects delete when category has products", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const cat = await pool.query(
      `SELECT c.id
       FROM categories c
       JOIN products p ON p.category_id = c.id AND p.is_active = true
       WHERE c.is_active = true
       LIMIT 1`,
    );
    expect(cat.rows.length).toBeGreaterThan(0);
    const id = cat.rows[0].id;

    const del = await request(app).delete(`/categories/${id}`).set(auth);
    expect(del.status).toBe(409);
    expect(del.body.error.code).toBe("CATEGORY_HAS_PRODUCTS");
  });
});
