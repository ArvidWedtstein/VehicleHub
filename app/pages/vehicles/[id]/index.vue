<script setup lang="ts">
definePageMeta({
  auth: true,
  layout: "vehicle",
  middleware: "vehicle-desktop-redirect",
});
</script>
<template>
  <UPage class="flex-1 min-h-0">
    <VehicleCard />
  </UPage>
</template>
