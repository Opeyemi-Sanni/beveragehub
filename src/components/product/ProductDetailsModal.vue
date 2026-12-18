<script setup lang="ts">
import { X } from "lucide-vue-next";

import BaseModal from "../base/BaseModal.vue";
import type { Product } from "../../types/product";
import { formatPrice } from "../../utils/formatPrice";

defineProps<{
  product: Product | null;
}>();

const emit = defineEmits<{
  close: [];
  addToCart: [product: Product];
}>();
</script>

<template>
  <BaseModal
    :open="!!product"
    max-width="max-w-2xl"
    z-index="z-[60]"
    @close="emit('close')"
  >
    <div
      v-if="product"
      class="relative grid w-full overflow-hidden rounded-2xl bg-white sm:grid-cols-2"
    >
      <button
        @click="emit('close')"
        class="absolute right-3 top-3 z-10 rounded-full bg-white p-2 shadow"
        aria-label="Close product details"
      >
        <X :size="18" />
      </button>

      <div class="flex min-h-64 items-center justify-center bg-neutral-50 p-8">
        <img
          :src="product.image"
          :alt="product.name"
          class="max-h-72 w-full object-contain"
        />
      </div>

      <div class="flex flex-col justify-center p-7">
        <p class="text-xs font-bold uppercase tracking-widest text-[#a8730b]">
          {{ product.category }}
        </p>

        <h3 class="mt-2 text-2xl font-bold">
          {{ product.name }}
        </h3>

        <p class="mt-3 text-sm leading-6 text-neutral-600">
          {{ product.description }}
        </p>

        <p class="mt-5 text-2xl font-extrabold">
          {{ formatPrice(product.price) }}
        </p>

        <button
          @click="emit('addToCart', product)"
          class="mt-6 rounded-lg bg-[#d9a52c] py-3 font-bold text-white"
        >
          Add to cart
        </button>
      </div>
    </div>
  </BaseModal>
</template>
