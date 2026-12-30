import request from "supertest";
import type { Express } from "express";

export async function loginAsAdmin(app: Express): Promise<string> {
  const res = await request(app).post("/auth/login").send({
    email: "admin@stockpet.local",
    password: "password123",
  });
  if (res.status !== 200 || !res.body.token) {
    throw new Error(`loginAsAdmin failed: ${res.status} ${JSON.stringify(res.body)}`);
  }
  return res.body.token as string;
}
export async function loginAsSeller(app: Express): Promise<string> {
    const res = await request(app).post("/auth/login").send({
      email: "seller@stockpet.local",
      password: "password123",
    });
    if (res.status !== 200 || !res.body.token) {
      throw new Error(`loginAsSeller failed: ${res.status} ${JSON.stringify(res.body)}`);
    }
    return res.body.token as string;
  }

export function bearer(token: string) {
  return { Authorization: `Bearer ${token}` };
}
