import { z } from "zod";

export const createSuppliersSchema = z.object({
  name: z.string().min(1),
  phone: z.string().optional(),
  email: z.string().optional(), 
  notes: z.string().optional(),  
});