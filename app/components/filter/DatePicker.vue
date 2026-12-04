<script setup lang="ts">
import type { CalendarDate } from "@internationalized/date";

defineProps<{
  minValue?: CalendarDate;
  maxValue?: CalendarDate;
  ariaLabel?: string;
}>();

const model = defineModel<CalendarDate | null | undefined>();
</script>

<template>
  <UInputDate
    v-model="model"
    :min-value="minValue"
    :max-value="maxValue"
    :aria-label="ariaLabel"
    class="w-full"
  >
    <template #trailing>
      <UPopover>
        <UButton
          color="neutral"
          variant="link"
          size="sm"
          icon="mdi:calendar"
          aria-label="Open calendar"
          class="px-0"
        />
        <template #content>
          <UCalendar
            v-model="model"
            :min-value="minValue"
            :max-value="maxValue"
            class="p-2"
          />
        </template>
      </UPopover>
    </template>
  </UInputDate>
</template>
