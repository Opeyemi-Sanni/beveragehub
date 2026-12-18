<script setup lang="ts">
withDefaults(
  defineProps<{
    open: boolean;
    maxWidth?: string;
    zIndex?: string;
  }>(),
  {
    maxWidth: "max-w-md",
    zIndex: "z-[70]",
  }
);

defineEmits<{
  close: [];
}>();
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      :class="['fixed inset-0 flex items-center justify-center bg-black/50 p-4', zIndex]"
      @click.self="$emit('close')"
    >
      <div class="w-full" :class="maxWidth">
        <slot />
      </div>
    </div>
  </Teleport>
</template>
