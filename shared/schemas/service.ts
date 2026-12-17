import * as z from "zod";
import { convertToDatetimeLocal } from "../utils/convert";
import { dbToForm, nullish } from "./utils";

export const serviceItemFormSchema = z.object({
  id: z.number().positive().optional(),
  service_log_id: z.number().positive().optional(),
  description: z.string().optional(),
  quantity: z
    .number({ error: "Quantity is required" })
    .min(0, "Amount cannot be less than 0")
    .default(1),
  cost: z.number({ error: "Cost is required" }).positive().default(0),
});

export const serviceFormSchema = z.object({
  id: z.number().positive().optional(),
  vehicle_id: z.number().positive(),
  date: z.string().default(convertToDatetimeLocal()),
  type: z.string().nonempty("Type is required").default(""),
  provider: nullish(z.string()),
  mileage: nullish(z.number().positive()),
  currency: z.currencyCode().default("NOK"),
  notes: nullish(z.string()),
});
