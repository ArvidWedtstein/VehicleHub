import type { TablesAndViews, FilterSchema, FilterField } from "./filterSchema";
import { CalendarDate } from "@internationalized/date";
import { createFilterState, isFilterActive, rangeBounds } from "./filterState";

const toQueryValue = (v: any) => (v instanceof CalendarDate ? v.toString() : v);

export const useFilterBuilder = <Table extends keyof TablesAndViews>(
  schema: FilterSchema<Table>,
) => {
  type Row = TablesAndViews[Table]["Row"];

  const filterState = ref<Record<string, any>>(createFilterState(schema));

  const buildFilters = computed<FilterOption<Row>[]>(() => {
    const filters: FilterOption<Row>[] = [];

    for (const field of schema) {
      const value = filterState.value[String(field.column)];
      if (!isFilterActive(field, value)) continue;

      if (field.transform) {
        const result = field.transform(value);
        if (result) filters.push(...result);
        continue;
      }

      switch (field.type) {
        case "range":
        case "date-range": {
          const [min, max] = value as unknown[];
          const [lo, hi] = rangeBounds(field);

          // Skip a slider thumb that's still at its edge.
          if (min != null && min !== lo)
            filters.push({
              column: field.column,
              operator: "gte",
              value: toQueryValue(min),
            });

          if (max != null && max !== hi)
            filters.push({
              column: field.column,
              operator: "lte",
              value: toQueryValue(max),
            });
          break;
        }

        case "multi-select":
          filters.push({ column: field.column, operator: "in", value });
          break;

        case "text":
        case "search":
          filters.push({
            column: field.column,
            operator: field.operator ?? "ilike",
            value: (value as string).trim(),
          });
          break;

        default:
          filters.push({
            column: field.column,
            operator: field.operator ?? "eq",
            value: toQueryValue(value),
          });
      }
    }

    return filters;
  });

  const activeCount = computed(
    () =>
      schema.filter((f) =>
        isFilterActive(f, filterState.value[String(f.column)]),
      ).length,
  );

  const resetFilters = () => {
    filterState.value = createFilterState(schema);
  };

  return { schema, filterState, buildFilters, resetFilters };
};
