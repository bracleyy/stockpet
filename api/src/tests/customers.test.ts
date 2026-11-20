import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "../app.js";
import { loginAsAdmin, bearer } from "./helpers/auth.js";

describe("customers", () => {
  it("returns status ok", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const res = await request(app).get("/customers").set(auth);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("creates a new customer", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const full_name = `Client-${Date.now()}`;
    const res = await request(app)
      .post("/customers")
      .set(auth)
      .send({ full_name });
    expect(res.status).toBe(201);
    expect(res.body.full_name).toBe(full_name);
  });

  it("returns one customer by id", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const list = await request(app).get("/customers").set(auth);
    const id = list.body[0].id;

    const res = await request(app).get(`/customers/${id}`).set(auth);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(id);
  });

  it("returns 404 when customer does not exist", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const res = await request(app)
      .get("/customers/00000000-0000-0000-0000-000000000000")
      .set(auth);
    expect(res.status).toBe(404);
  });

  it("updates a customer", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const list = await request(app).get("/customers").set(auth);
    const id = list.body[0].id;
    const full_name = `Client-modifie-${Date.now()}`;

    const res = await request(app)
      .patch(`/customers/${id}`)
      .set(auth)
      .send({ full_name });
    expect(res.status).toBe(200);
    expect(res.body.full_name).toBe(full_name);
  });

  it("deletes a customer", async () => {
    const app = createApp();
    const auth = bearer(await loginAsAdmin(app));
    const list = await request(app).get("/customers").set(auth);
    const id = list.body[0].id;

    const del = await request(app).delete(`/customers/${id}`).set(auth);
    expect(del.status).toBe(200);

    const again = await request(app).get(`/customers/${id}`).set(auth);
    expect(again.status).toBe(404);
  });
});
