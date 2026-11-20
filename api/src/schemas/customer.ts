import { z } from "zod";

export const createCustomerSchema = z.object({
  full_name: z.string().min(1),
  phone: z.string().optional(),
  email: z.string().optional(),
  notes: z.string().optional(),
});
