import { z } from "zod";

export const createProductSchema = z.object({
  sku: z.string().min(1),
  name: z.string().min(1),
  category_id: z.string().uuid(),
  purchase_price_cents: z.number().int().min(0),
  sale_price_cents: z.number().int().min(0),
  low_stock_threshold: z.number().int().min(0).optional().default(0),
});