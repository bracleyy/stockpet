import "dotenv/config";
import express from "express";
import { healthRouter } from "./routes/health.js";
import { productsRouter } from "./routes/products.js";


export function createApp() {
  const app = express();
  app.use(express.json());
  app.use("/health", healthRouter);
  app.use("/products", productsRouter);
  return app;
}