<script setup lang="ts" generic="Table extends keyof TablesAndViews">
import type {
  FilterField,
  FilterSchema,
  TablesAndViews,
} from "~/composables/filterBuilder/filterSchema";
import {
  createFilterState,
  getDefaultValue,
  isFilterActive,
  rangeBounds,
} from "~/composables/filterBuilder/filterState";

type Field = FilterField<Table>;

const props = defineProps<{
  schema: FilterSchema<Table>;
}>();

const state = defineModel<Record<string, any>>({ required: true });

const key = (f: Field) => String(f.column);

const openItems = computed(() =>
  props.schema.filter((f) => f.defaultOpen !== false).map(key),
);

const activeCount = computed(
  () => props.schema.filter((f) => isActive(f)).length,
);

const isActive = (f: Field) => isFilterActive(f, state.value[key(f)]);
const get = (f: Field) => state.value[key(f)];
const set = (f: Field, value: unknown) => {
  state.value = { ...state.value, [key(f)]: value };
};

/** Update one end of a [min, max] tuple (dates and number inputs). */
function setEnd(f: Field, index: 0 | 1, value: unknown) {
  const next = [...(get(f) ?? [null, null])];
  next[index] = value ?? null;
  set(f, next);
}

/** Number inputs emit ""/NaN when emptied: treat that as "no value". */
const toNumber = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) ? v : null;

function setRangeEnd(f: Field, index: 0 | 1, value: unknown) {
  // Emptied slider-type ranges fall back to their edge; input ranges to null.
  setEnd(f, index, toNumber(value) ?? rangeBounds(f)[index]);
}

const clearField = (f: Field) => set(f, getDefaultValue(f));
const clearAll = () => (state.value = createFilterState(props.schema));
</script>

<template>
  <div class="flex flex-col divide-y-2 divide-neutral">
    <div class="flex items-center justify-between gap-2 px-4 py-3">
      <p class="text-sm text-muted" aria-live="polite">
        {{
          activeCount === 0
            ? "No filters applied"
            : `${activeCount} ${activeCount === 1 ? "filter" : "filters"} applied`
        }}
      </p>
      <UButton
        v-if="activeCount > 0"
        label="Clear all"
        color="neutral"
        variant="link"
        size="sm"
        @click="clearAll"
      />
    </div>

    <UAccordion
      type="multiple"
      :items="schema"
      value-key="column"
      :default-value="openItems"
    >
      <template #default="{ item }">
        <span class="flex items-center gap-2 truncate">
          {{ item.label }}
          <template v-if="isActive(item)">
            <span class="size-2 rounded-full bg-primary" aria-hidden="true" />
            <span class="sr-only">Filter applied</span>
          </template>
        </span>
      </template>

      <template #body="{ item }">
        <div class="flex flex-col gap-3 p-4">
          <!-- select: pick one -->
          <URadioGroup
            v-if="item.type === 'select'"
            :model-value="get(item)"
            :items="item.options ?? []"
            size="lg"
            @update:model-value="set(item, $event)"
          />

          <!-- multi-select: pick many -->
          <UCheckboxGroup
            v-else-if="item.type === 'multi-select'"
            :model-value="get(item)"
            :items="item.options ?? []"
            size="lg"
            @update:model-value="set(item, $event)"
          />

          <!-- text / search -->
          <UInput
            v-else-if="item.type === 'text' || item.type === 'search'"
            :type="item.type"
            :model-value="get(item)"
            :placeholder="item.placeholder"
            :aria-label="item.label"
            class="w-full"
            @update:model-value="set(item, $event)"
          />

          <!-- number -->
          <UInput
            v-else-if="item.type === 'number'"
            type="number"
            :model-value="get(item)"
            :model-modifiers="{ number: true }"
            :placeholder="item.placeholder"
            :aria-label="item.label"
            class="w-full"
            @update:model-value="set(item, toNumber($event))"
          />

          <!-- single date -->
          <FilterDatePicker
            v-else-if="item.type === 'date'"
            :model-value="get(item)"
            :aria-label="item.label"
            @update:model-value="set(item, $event ?? null)"
          />

          <!-- date range: state is [from, to] -->
          <div
            v-else-if="item.type === 'date-range'"
            class="flex flex-wrap items-end gap-2"
          >
            <UFormField label="From" class="grow">
              <FilterDatePicker
                :model-value="get(item)?.[0]"
                :max-value="get(item)?.[1] ?? undefined"
                aria-label="From date"
                @update:model-value="setEnd(item, 0, $event)"
              />
            </UFormField>

            <UIcon name="mdi:minus" class="mb-2.5 hidden md:inline-block" />

            <UFormField label="To" class="grow">
              <FilterDatePicker
                :model-value="get(item)?.[1]"
                :min-value="get(item)?.[0] ?? undefined"
                aria-label="To date"
                @update:model-value="setEnd(item, 1, $event)"
              />
            </UFormField>
          </div>

          <!-- range as two number inputs -->
          <div
            v-else-if="item.type === 'range' && item.inputType === 'input'"
            class="flex w-full flex-wrap items-center gap-2"
          >
            <UInput
              :model-value="get(item)?.[0]"
              :model-modifiers="{ number: true }"
              type="number"
              :min="item.range?.min"
              :max="item.range?.max"
              :step="item.range?.step"
              placeholder="Min"
              aria-label="Minimum"
              class="grow"
              @update:model-value="setRangeEnd(item, 0, $event)"
            />
            <UIcon name="mdi:minus" class="hidden md:inline-block" />
            <UInput
              :model-value="get(item)?.[1]"
              :model-modifiers="{ number: true }"
              type="number"
              :min="item.range?.min"
              :max="item.range?.max"
              :step="item.range?.step"
              placeholder="Max"
              aria-label="Maximum"
              class="grow"
              @update:model-value="setRangeEnd(item, 1, $event)"
            />
          </div>

          <!-- range as slider (default) -->
          <div v-else-if="item.type === 'range'" class="flex flex-col gap-2">
            <USlider
              :model-value="get(item)"
              v-bind="item.range"
              tooltip
              @update:model-value="set(item, $event)"
            />
            <p class="text-sm text-muted tabular-nums">
              {{ get(item)?.[0] }} – {{ get(item)?.[1] }}
            </p>
          </div>

          <!-- boolean -->
          <UCheckbox
            v-else-if="item.type === 'boolean'"
            :model-value="get(item)"
            :label="item.label"
            @update:model-value="set(item, $event === true)"
          />

          <!-- custom: render it yourself via the #custom slot -->
          <slot
            v-else-if="item.type === 'custom'"
            name="custom"
            :field="item"
            :value="get(item)"
            :update="(v: unknown) => set(item, v)"
          />

          <UButton
            v-if="isActive(item)"
            label="Clear"
            color="neutral"
            variant="link"
            size="xs"
            class="self-end px-0"
            @click="clearField(item)"
          />
        </div>
      </template>
    </UAccordion>

    <slot name="actions" :clear-all="clearAll" :active-count="activeCount" />
  </div>
</template>
