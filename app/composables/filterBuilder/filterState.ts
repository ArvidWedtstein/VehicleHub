// composables/filterBuilder/filterState.ts
import type { FilterField, FilterSchema, TablesAndViews } from "./filterSchema";

type Tbl = keyof TablesAndViews;

/** Only arrays need copying; structuredClone would strip CalendarDate prototypes. */
const cloneDefault = (v: unknown) => (Array.isArray(v) ? [...v] : v);

/** Bounds a slider starts at. Number-input ranges and date ranges have none. */
export function rangeBounds<T extends Tbl>(
  field: FilterField<T>,
): [number | null, number | null] {
  return field.type === "range" && field.range && field.inputType !== "input"
    ? [field.range.min, field.range.max]
    : [null, null];
}

/** The "nothing selected" value for one field. */
export function getDefaultValue<T extends Tbl>(field: FilterField<T>): any {
  if (field.default !== undefined) return cloneDefault(field.default);

  switch (field.type) {
    case "multi-select":
      return [];
    case "boolean":
      return false;
    case "date-range":
      return [null, null];
    case "range":
      return rangeBounds(field);
    default: // select, text, search, number, date
      return null;
  }
}

/**
 * True when the value would produce a filter. buildFilters uses this too,
 * so the UI indicators and the query never disagree.
 */
export function isFilterActive<T extends Tbl>(
  field: FilterField<T>,
  value: any,
): boolean {
  switch (field.type) {
    case "multi-select":
      return Array.isArray(value) && value.length > 0;
    case "text":
    case "search":
      return typeof value === "string" && value.trim() !== "";
    case "boolean":
      return value === true;
    case "date-range":
      return Array.isArray(value) && (value[0] != null || value[1] != null);
    case "range": {
      if (!Array.isArray(value)) return false;
      const [lo, hi] = rangeBounds(field);
      return (
        (value[0] != null && value[0] !== lo) ||
        (value[1] != null && value[1] !== hi)
      );
    }
    default: // select, number, date
      return value != null && value !== "" && !Number.isNaN(value);
  }
}

export function createFilterState<T extends Tbl>(
  schema: FilterSchema<T>,
): Record<string, any> {
  return Object.fromEntries(
    schema.map((f) => [String(f.column), getDefaultValue(f)]),
  );
}
