import z from "zod";

export const nullish = <T extends z.ZodType>(schema: T) =>
  schema.nullish().transform((v) => v ?? undefined);

export const dbToForm = <T extends z.ZodType>(schema: T) =>
  schema.nullish().transform((val) => val ?? undefined);

export const isFieldRequired = <T extends z.ZodRawShape>(
  schema: z.ZodObject<T>,
  field: keyof T,
): boolean => {
  const fieldSchema = schema.shape[field];
  if (!fieldSchema) return false;

  if (fieldSchema._zod?.optin === "optional") {
    return false;
  }

  if (fieldSchema instanceof z.ZodString) {
    return (
      Boolean(fieldSchema.format) ||
      (fieldSchema.minLength !== null && fieldSchema.minLength >= 1)
    );
  }

  if (fieldSchema instanceof z.ZodArray) {
    return !fieldSchema.safeParse([]).success;
  }

  return true;
};
