<script setup lang="ts">
import { computed } from "vue";
import { Minus, Plus, X } from "lucide-vue-next";

import BaseDrawer from "../base/BaseDrawer.vue";
import type { CartItem } from "../../types/product";
import { formatPrice } from "../../utils/formatPrice";

const props = defineProps<{
  open: boolean;
  cart: CartItem[];
}>();

const emit = defineEmits<{
  close: [];
  updateQuantity: [productId: number, amount: number];
  checkout: [];
}>();

const cartCount = computed(() =>
  props.cart.reduce((total, item) => total + item.quantity, 0)
);

const cartTotal = computed(() =>
  props.cart.reduce((total, item) => total + item.product.price * item.quantity, 0)
);
</script>

<template>
  <BaseDrawer :open="open" @close="emit('close')">
    <div class="flex items-center justify-between border-b p-5">
      <h3 class="text-lg font-extrabold">Your cart ({{ cartCount }})</h3>

      <button @click="emit('close')" aria-label="Close cart">
        <X />
      </button>
    </div>

    <div class="flex-1 space-y-4 overflow-y-auto p-5">
      <p v-if="!cart.length" class="py-12 text-center text-sm text-neutral-500">
        Your cart is empty.
      </p>

      <div
        v-for="item in cart"
        :key="item.product.id"
        class="flex items-center gap-3 border-b pb-4"
      >
        <img
          :src="item.product.image"
          :alt="item.product.name"
          class="h-16 w-14 rounded-lg object-contain"
        />

        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-bold">
            {{ item.product.name }}
          </p>

          <p class="mt-1 text-sm font-semibold text-[#a8730b]">
            {{ formatPrice(item.product.price) }}
          </p>

          <div class="mt-2 flex items-center gap-3">
            <button
              @click="emit('updateQuantity', item.product.id, -1)"
              aria-label="Decrease quantity"
            >
              <Minus :size="14" />
            </button>

            <span>{{ item.quantity }}</span>

            <button
              @click="emit('updateQuantity', item.product.id, 1)"
              aria-label="Increase quantity"
            >
              <Plus :size="14" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="border-t p-5">
      <div class="mb-4 flex justify-between font-bold">
        <span>Total</span>
        <span>{{ formatPrice(cartTotal) }}</span>
      </div>

      <button
        @click="emit('checkout')"
        :disabled="!cart.length"
        class="w-full rounded-lg bg-[#d9a52c] py-3 font-bold text-white disabled:opacity-40"
      >
        Proceed to checkout
      </button>
    </div>
  </BaseDrawer>
</template>
