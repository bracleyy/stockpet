import { Router, type Request } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../db/pool.js";
import { loginSchema } from "../schemas/auth.js";
import { authenticate } from "../middleware/authenticate.js";
import { loginRateLimit } from "../middleware/loginRateLimit.js";

export const authRouter = Router();

authRouter.post("/login", loginRateLimit, async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid login data",
        details: parsed.error.flatten(),
      },
    });
  }

  const { email, password } = parsed.data;

  const result = await pool.query(
    `SELECT id, email, full_name, role, password_hash FROM users WHERE email = $1`,
    [email],
  );

  const user = result.rows[0];

  if (!user) {
    return res.status(401).json({
      error: {
        code: "INVALID_CREDENTIALS",
        message: "Invalid credentials",
        details: null,
      },
    });
  }

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) {
    return res.status(401).json({
      error: {
        code: "INVALID_CREDENTIALS",
        message: "Invalid credentials",
        details: null,
      },
    });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not set");
  }

  const token = jwt.sign({ sub: user.id, role: user.role }, secret, {
    expiresIn: "8h",
  });

  return res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      full_name: user.full_name,
      role: user.role,
    },
  });
});

authRouter.get("/me", authenticate, async (req, res) => {
  const authUser = (req as Request & { user?: { id: string; role: string } })
    .user;
  if (!authUser) {
    return res.status(401).json({
      error: { code: "UNAUTHORIZED", message: "Unauthorized", details: null },
    });
  }

  const result = await pool.query(
    `SELECT id, email, full_name, role FROM users WHERE id = $1`,
    [authUser.id],
  );

  if (result.rows.length === 0) {
    return res.status(401).json({
      error: { code: "UNAUTHORIZED", message: "Unauthorized", details: null },
    });
  }

  return res.json(result.rows[0]);
});
