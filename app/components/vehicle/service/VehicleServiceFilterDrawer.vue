<script setup lang="ts">
import type { FilterSchema } from "~/composables/filterBuilder/filterSchema";
import { isFilterActive } from "~/composables/filterBuilder/filterState";

const open = ref(false);

const emit = defineEmits<{
  (e: "applyFilters", filters: typeof buildFilters): void;
}>();

const filterSchema: FilterSchema<"vehicleservicelogs_with_items"> = [
  {
    column: "currency",
    label: "Currency",
    type: "multi-select",
    operator: "in",
    options: [
      { label: "Euro", value: "EUR" },
      { label: "Norwegian Krone", value: "NOK" },
    ],
  },
  {
    column: "mileage",
    label: "Mileage",
    type: "number",
  },
  {
    column: "total_cost",
    label: "Cost",
    type: "number",
  },
  { column: "date", label: "Date", type: "date-range" },
  { column: "notes", label: "Notes", type: "search" },
];

const { schema, filterState, buildFilters, resetFilters } =
  useFilterBuilder(filterSchema);

const applyFilters = async () => {
  console.log("filters", buildFilters.value);
  emit("applyFilters", buildFilters);

  open.value = false;
};

const appliedCount = computed(
  () =>
    schema.filter((f) => isFilterActive(f, filterState.value[String(f.column)]))
      .length,
);
</script>

<template>
  <UDrawer
    v-model:open="open"
    direction="bottom"
    title="Filter"
    description="Narrow the results. Changes apply when you select Apply."
    inset
    handleOnly
  >
    <slot name="trigger" :applied-count="appliedCount">
      <UChip :text="appliedCount" :show="appliedCount > 0" size="3xl">
        <UButton
          label="Filters"
          icon="mdi:filter-variant"
          color="neutral"
          variant="outline"
        />
      </UChip>
    </slot>

    <template #body>
      <!-- <FilterForm class="m-0" :schema="schema" :filterState="filterState" /> -->
      <FilterPanel :schema="schema" v-model="filterState" />
    </template>
    <template #footer>
      <div class="flex gap-2">
        <UButton label="Apply" size="lg" @click="applyFilters" />

        <UButton
          label="Reset"
          color="neutral"
          variant="soft"
          size="lg"
          @click="resetFilters"
        />
      </div>
    </template>
  </UDrawer>
</template>
