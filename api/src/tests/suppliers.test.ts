import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "../app.js";
import { loginAsAdmin, bearer } from "./helpers/auth.js";

describe("suppliers", () => {
  it("returns status ok", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const res = await request(app).get("/suppliers").set(auth);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("creates a new supplier", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const name = `TEST-${Date.now()}`;
    const res = await request(app).post("/suppliers").set(auth).send({ name });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe(name);
  });

  it("returns one supplier by id", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const list = await request(app).get("/suppliers").set(auth);
    const id = list.body[0].id;

    const res = await request(app).get(`/suppliers/${id}`).set(auth);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(id);
  });

  it("returns 404 when supplier does not exist", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const res = await request(app)
      .get("/suppliers/00000000-0000-0000-0000-000000000000")
      .set(auth);
    expect(res.status).toBe(404);
  });

  it("updates a supplier", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const list = await request(app).get("/suppliers").set(auth);
    const id = list.body[0].id;
    const name = `nom-modifie-${Date.now()}`;

    const res = await request(app)
      .patch(`/suppliers/${id}`)
      .set(auth)
      .send({ name });
    expect(res.status).toBe(200);
    expect(res.body.name).toBe(name);
  });

  it("soft deletes a supplier", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const list = await request(app).get("/suppliers").set(auth);
    const id = list.body[0].id;

    const del = await request(app).delete(`/suppliers/${id}`).set(auth);
    expect(del.status).toBe(200);

    const again = await request(app).get(`/suppliers/${id}`).set(auth);
    expect(again.status).toBe(404);
  });
});
