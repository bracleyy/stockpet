import { describe, it, expect } from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";
import { createApp } from "../app.js";
import { loginAsAdmin,loginAsSeller, bearer } from "./helpers/auth.js";

describe("auth", () => {
  it("logs in with valid credentials", async () => {
    const app = createApp();
    const res = await request(app).post("/auth/login").send({
      email: "admin@stockpet.local",
      password: "password123",
    });

    expect(res.status).toBe(200);
    expect(typeof res.body.token).toBe("string");
    expect(res.body.user.email).toBe("admin@stockpet.local");
    expect(res.body.user.password_hash).toBeUndefined();
  });

  it("rejects invalid credentials with generic message", async () => {
    const app = createApp();
    const res = await request(app).post("/auth/login").send({
      email: "admin@stockpet.local",
      password: "wrong-password",
    });

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe("INVALID_CREDENTIALS");
  });

  it("rejects unknown email with same generic message", async () => {
    const app = createApp();
    const res = await request(app).post("/auth/login").send({
      email: "nobody@stockpet.local",
      password: "password123",
    });

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe("INVALID_CREDENTIALS");
  });

  it("returns 401 for protected route without token", async () => {
    const app = createApp();
    const res = await request(app).get("/products");
    expect(res.status).toBe(401);
  });

  it("returns 401 for forged token", async () => {
    const app = createApp();
    const fake = jwt.sign(
      { sub: "00000000-0000-0000-0000-000000000000", role: "admin" },
      "wrong-secret",
      { expiresIn: "1h" },
    );
    const res = await request(app)
      .get("/products")
      .set(bearer(fake));
    expect(res.status).toBe(401);
  });

  it("returns 401 for expired token", async () => {
    const app = createApp();
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_SECRET is not set");

    const expired = jwt.sign(
      { sub: "00000000-0000-0000-0000-000000000000", role: "admin" },
      secret,
      { expiresIn: -10 },
    );
    const res = await request(app)
      .get("/products")
      .set(bearer(expired));
    expect(res.status).toBe(401);
  });
  it("rejects a token whose role was changed", async () => {
    const app = createApp();
    const token = await loginAsSeller(app);

    const [header, payload, signature] = token.split(".");                    // couper en 3 morceaux
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());    // lire le contenu
    data.role = "admin";                                                     // tricher
    const fakePayload = Buffer.from(JSON.stringify(data)).toString("base64url");
    const fakeToken = `${header}.${fakePayload}.${signature}`;                // recoller

    const res = await request(app).get("/products").set(bearer(fakeToken));
    expect(res.status).toBe(401);
  });

  it("returns current user on GET /auth/me", async () => {
    const app = createApp();
    const token = await loginAsAdmin(app);
    const res = await request(app).get("/auth/me").set(bearer(token));

    expect(res.status).toBe(200);
    expect(res.body.email).toBe("admin@stockpet.local");
    expect(res.body.password_hash).toBeUndefined();
  });
});
