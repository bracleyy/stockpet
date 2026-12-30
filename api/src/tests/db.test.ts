import "dotenv/config";
import { describe, it, expect, afterAll } from "vitest";
import { pool } from "../db/pool.js";

describe("database", () => {
  afterAll(async () => {
    await pool.end();
  });

  it("connects to postgres", async () => {
    const result = await pool.query("SELECT 1 AS ok");
    expect(result.rows[0].ok).toBe(1);
  });
});