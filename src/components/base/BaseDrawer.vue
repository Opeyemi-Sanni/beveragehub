<script setup lang="ts">
withDefaults(
  defineProps<{
    open: boolean;
    width?: string;
    side?: "left" | "right";
  }>(),
  {
    width: "max-w-sm",
    side: "right",
  }
);

defineEmits<{
  close: [];
}>();
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-50 bg-black/40" @click.self="$emit('close')">
      <aside
        :class="[
          'absolute top-0 flex h-full w-full flex-col bg-white shadow-2xl',
          width,
          side === 'right' ? 'right-0' : 'left-0',
        ]"
      >
        <slot />
      </aside>
    </div>
  </Teleport>
</template>
