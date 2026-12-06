<script setup lang="ts">
import type { Tables } from "~/types/supabase";
import FilesForm from "./components/FilesForm.vue";
import ServiceForm from "./components/ServiceForm.vue";
import type { StepperItem } from "@nuxt/ui";
import { useServiceForm } from "./useServiceForm";

const { vehicleId, serviceId } = defineProps<{
  vehicleId: Tables<"VehicleServiceLogs">["vehicle_id"];
  serviceId?: Tables<"VehicleServiceLogs">["id"];
}>();

const emit = defineEmits<{
  close: [boolean];
}>();

const {
  serviceFormSchema,
  service,
  serviceFiles,
  serviceItems,
  vehicle,
  isEdit,
  initialize,
  save,
} = useServiceForm(vehicleId, serviceId);

const toast = useToast();

const onOpen = () => {
  initialize();
};

const onFormSubmit = async () => {
  try {
    await save();

    toast.add({
      title: `Successfully ${service.value.id ? "updated" : "created"} service`,
      color: "success",
    });

    emit("close", true);
  } catch (error) {
    toast.add({ title: `Something went wrong. ${error}`, color: "error" });
  }
};
</script>

<template>
  <UModal
    :title="isEdit ? 'Edit Service' : 'Create Service'"
    :close="{ onClick: () => emit('close', false) }"
    fullscreen
    @after:enter="onOpen"
    :ui="{ footer: 'justify-end' }"
  >
    <template #body>
      <UForm
        id="vehicle-service-form"
        data-testid="vehicle-service-form"
        :schema="serviceFormSchema"
        :state="service"
        @submit="onFormSubmit"
        loadingAuto
      >
        <ServiceForm
          v-model="service"
          v-model:serviceItems="serviceItems"
          :mileage_unit="vehicle?.mileage_unit || 'kilometer'"
        >
          <div class="col-span-full">
            <FilesForm v-model="service" v-model:files="serviceFiles" />
          </div>
        </ServiceForm>
      </UForm>
    </template>

    <template #footer>
      <UButton
        label="Cancel"
        variant="subtle"
        color="neutral"
        @click="emit('close', false)"
      />

      <UButton
        type="submit"
        form="vehicle-service-form"
        :label="isEdit ? 'Save' : 'Create'"
        color="primary"
        :icon="isEdit ? 'mdi:content-save' : 'mdi:plus'"
      />
    </template>
  </UModal>
</template>
