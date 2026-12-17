<script setup lang="ts">
import type { TablesInsert, TablesUpdate } from "~/types/supabase";
import ItemsTable from "./ItemsTable.vue";
import type { ServiceSchema } from "../useServiceForm";
import { isFieldRequired } from "#shared/schemas/utils.ts";
import { serviceFormSchema } from "#shared/schemas/service.ts";

type Props = {
  mileage_unit?: string;
};

withDefaults(defineProps<Props>(), {
  mileage_unit: "kilometer",
});

const service = defineModel<Partial<ServiceSchema>>({ required: true });

const serviceItems = defineModel<
  | TablesInsert<"VehicleServiceLogsItems">[]
  | TablesUpdate<"VehicleServiceLogsItems">[]
>("serviceItems", { required: true, default: () => [] });

const serviceTypeOptions = [
  "Oil Change",
  "Timing belt",
  "Timing Chain",
  "Brake Pads",
  "Tires",
  "Battery",
  "Spark Plugs",
  "Air Filter",
  "Fuel Filter",
  "Transmission Fluid",
  "Coolant",
];

const { currencies, pending: currenciesPending } = useCurrencies();
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-6 gap-x-6 gap-y-4 flex-1">
    <UFormField
      class="sm:col-span-full"
      label="Date"
      name="date"
      :required="isFieldRequired(serviceFormSchema, 'date')"
    >
      <FormInputDateTime v-model="service.date" class="w-full hidden lg:flex" />
      <UInput
        type="datetime-local"
        v-model="service.date"
        class="w-full lg:hidden"
      />
    </UFormField>

    <UFormField
      class="sm:col-span-6"
      label="Type"
      name="type"
      :required="isFieldRequired(serviceFormSchema, 'type')"
    >
      <UInput
        type="text"
        v-model="service.type"
        class="w-full"
        list="service_types"
      />

      <datalist id="service_types">
        <option
          v-for="(option, optionIndex) in serviceTypeOptions"
          :key="optionIndex"
          :value="option"
        ></option>
      </datalist>
    </UFormField>

    <UFormField
      class="sm:col-span-4"
      label="Provider"
      name="provider"
      :required="isFieldRequired(serviceFormSchema, 'provider')"
    >
      <UInput type="text" v-model.trim="service.provider" class="w-full" />
    </UFormField>

    <UFormField
      class="sm:col-span-2"
      label="Odometer"
      name="mileage"
      :required="isFieldRequired(serviceFormSchema, 'mileage')"
    >
      <UInputNumber
        v-model="service.mileage"
        :min="0"
        class="w-full"
        :formatOptions="{
          style: 'unit',
          unit: mileage_unit || 'kilometer',
        }"
      />
    </UFormField>

    <UFormField
      class="col-span-full"
      label="Notes"
      name="notes"
      :required="isFieldRequired(serviceFormSchema, 'notes')"
    >
      <UTextarea v-model="service.notes" :rows="3" class="w-full" />
    </UFormField>

    <USeparator class="sm:col-span-5" label="Cost" position="start" size="lg" />

    <USelectMenu
      name="currency"
      v-model="service.currency"
      :items="currencies"
      labelKey="currency"
      valueKey="currency"
      :tabindex="-1"
      class="w-full"
      :loading="currenciesPending"
    />

    <div class="col-span-full">
      <ItemsTable v-model="service" v-model:serviceItems="serviceItems" />
    </div>

    <slot></slot>
  </div>
</template>
