import "dotenv/config";
import express from "express";
import { healthRouter } from "./routes/health.js";
import { productsRouter } from "./routes/products.js";
import { categoriesRouter } from "./routes/categories.js";
import { suppliersRouter } from "./routes/suppliers.js";
import { customersRouter } from "./routes/customers.js";
import { authRouter } from "./routes/auth.js";
import { authenticate } from "./middleware/authenticate.js";
import { authorize } from "./middleware/authorize.js";


export function createApp() {
  const app = express();
  app.use(express.json());
  app.use("/health", healthRouter);
  app.use("/auth",authRouter);

  app.use(authenticate);

  app.use("/products", productsRouter);
  app.use("/categories", categoriesRouter);
  app.use("/suppliers", authorize("admin", "manager"), suppliersRouter);
  app.use("/customers", customersRouter);

  return app;
}