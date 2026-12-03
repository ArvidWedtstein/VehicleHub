<script setup lang="ts">
import type { TableColumn, TableOptions, TableRow } from "@nuxt/ui";
import type { TablesInsert, TablesUpdate } from "~/types/supabase";

const UButton = resolveComponent("UButton");
const UInput = resolveComponent("UInput");

const table = useTemplateRef("table");

const { allowEdit = true } = defineProps<{
  allowEdit?: boolean;
}>();

type ServiceItem =
  | TablesInsert<"VehicleServiceLogsItems">
  | TablesUpdate<"VehicleServiceLogsItems">;
const service = defineModel<
  TablesInsert<"VehicleServiceLogs"> | TablesUpdate<"VehicleServiceLogs">
>({ required: true });

const serviceItems = defineModel<ServiceItem[]>("serviceItems", {
  required: true,
});

const handleAddItem = () => {
  serviceItems.value.push({
    cost: 0,
    description: "",
    quantity: 1,
  } as TablesInsert<"VehicleServiceLogsItems">);
};

const handleRemoveItem = (index: number, row: ServiceItem) => {
  serviceItems.value = serviceItems.value.filter((_, idx) => idx !== index);
};

const formatCostOptions: Intl.NumberFormatOptions = {
  style: "currency",
  currency: service.value?.currency || "EUR",
  currencyDisplay: "narrowSymbol",
  compactDisplay: "short",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
};

const columns = computed<TableColumn<ServiceItem>[]>(() => {
  const cols: TableColumn<ServiceItem>[] = [
    {
      accessorKey: "description",
      header: "Description",
    },
    {
      accessorKey: "quantity",
      header: ({ column }) => {
        const isSorted = column.getIsSorted();

        return h(UButton, {
          color: "neutral",
          variant: "ghost",
          label: "Quantity",
          icon: isSorted
            ? isSorted === "asc"
              ? "mdi:sort-ascending"
              : "mdi:sort-descending"
            : "mdi:sort",
          class: "-mx-2.5",
          onClick: () => column.toggleSorting(column.getIsSorted() === "asc"),
        });
      },
    },
    {
      accessorKey: "cost",
      cell: ({ row }) => {
        const cost = Number.parseFloat(row.getValue("cost"));

        return formatNumber(cost, formatCostOptions);
      },
      header: ({ column }) => {
        const isSorted = column.getIsSorted();

        return h(UButton, {
          color: "neutral",
          variant: "ghost",
          label: "Cost",
          icon: isSorted
            ? isSorted === "asc"
              ? "mdi:sort-ascending"
              : "mdi:sort-descending"
            : "mdi:sort",
          class: "-mx-2.5",
          onClick: () => column.toggleSorting(column.getIsSorted() === "asc"),
        });
      },
      footer: ({ column }) => {
        const totalSum = sum(
          column.getFacetedRowModel().rows,
          (row) =>
            Number.parseFloat(row.getValue("cost")) *
            Number.parseFloat(row.getValue("quantity")),
        );

        return `Total: ${formatNumber(totalSum, formatCostOptions)}`;
      },
    },
  ];

  if (allowEdit) {
    cols.push({
      id: "action",
    });
  }

  return cols;
});
</script>

<template>
  <div
    class="flex-1 divide-y divide-accented w-full border border-accented rounded-lg"
  >
    <UTable ref="table" :columns="columns" :data="serviceItems">
      <template v-if="allowEdit" #description-cell="{ row }">
        <UInput
          v-model="row.original.description"
          type="text"
          size="sm"
          variant="subtle"
        />
      </template>
      <template v-if="allowEdit" #cost-cell="{ row }">
        <UInputNumber
          v-model="row.original.cost"
          class="min-w-5 w-full"
          size="sm"
          variant="subtle"
          :formatOptions="formatCostOptions"
        />
      </template>
      <template v-if="allowEdit" #quantity-cell="{ row }">
        <UInputNumber
          v-model="row.original.quantity"
          size="sm"
          variant="subtle"
          class="w-full"
        />
      </template>

      <template v-if="allowEdit" #action-cell="{ row }">
        <UButton
          variant="soft"
          color="error"
          icon="mdi:trash"
          aria-label="Delete row"
          @click="handleRemoveItem(row.index, row.original)"
        />
      </template>
    </UTable>

    <div
      v-if="allowEdit"
      class="flex items-center gap-2 px-4 py-3.5 overflow-x-auto"
    >
      <UButton label="Add Item" icon="mdi:plus" @click="handleAddItem" />
    </div>
  </div>
</template>
