<script setup lang="ts">
import { ref } from "vue";
import { Check, Copy, Upload, X } from "lucide-vue-next";

import BaseModal from "../base/BaseModal.vue";
import type { CartItem } from "../../types/product";
import { formatPrice } from "../../utils/formatPrice";
import type { storeConfig } from "../../config/store";

type StoreConfig = typeof storeConfig;

interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
}

const props = defineProps<{
  open: boolean;
  cart: CartItem[];
  cartTotal: number;
  storeConfig: StoreConfig;
}>();

const emit = defineEmits<{
  close: [];
  submitOrder: [
    details: {
      customer: CustomerDetails;
      paymentReference: string;
      receiptFile: File;
      cart: CartItem[];
      total: number;
    }
  ];
}>();

const step = ref<"checkout" | "payment" | "confirmation">("checkout");

const customer = ref<CustomerDetails>({
  name: "",
  phone: "",
  address: "",
});

const paymentReference = ref("");
const receiptFile = ref<File | null>(null);
const copied = ref(false);
const submitted = ref(false);

function selectReceipt(event: Event) {
  const target = event.target as HTMLInputElement;
  receiptFile.value = target.files?.[0] ?? null;
}

async function copyAccountNumber() {
  try {
    await navigator.clipboard.writeText(props.storeConfig.accountNumber);

    copied.value = true;
    window.setTimeout(() => {
      copied.value = false;
    }, 1800);
  } catch {
    copied.value = false;
  }
}

function submitReceipt() {
  if (!receiptFile.value) return;

  emit("submitOrder", {
    customer: { ...customer.value },
    paymentReference: paymentReference.value,
    receiptFile: receiptFile.value,
    cart: props.cart,
    total: props.cartTotal,
  });

  submitted.value = true;
}

function closeCheckout() {
  step.value = "checkout";
  submitted.value = false;
  emit("close");
}
</script>

<template>
  <BaseModal :open="open" max-width="max-w-md" @close="closeCheckout">
    <div
      class="relative max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
    >
      <button
        @click="closeCheckout"
        class="absolute right-4 top-4"
        aria-label="Close checkout"
      >
        <X />
      </button>

      <!-- Delivery details -->
      <template v-if="step === 'checkout'">
        <h3 class="text-2xl font-extrabold">Delivery details</h3>

        <p class="mt-2 text-sm text-neutral-600">Where should we deliver your drinks?</p>

        <form class="mt-5 space-y-4" @submit.prevent="step = 'payment'">
          <input
            v-model="customer.name"
            required
            placeholder="Full name"
            class="w-full rounded-xl border border-neutral-200 px-4 py-3 outline-none focus:border-[#c58b18]"
          />

          <input
            v-model="customer.phone"
            required
            type="tel"
            placeholder="Phone number"
            class="w-full rounded-xl border border-neutral-200 px-4 py-3 outline-none focus:border-[#c58b18]"
          />

          <textarea
            v-model="customer.address"
            required
            rows="3"
            placeholder="Delivery address"
            class="w-full rounded-xl border border-neutral-200 px-4 py-3 outline-none focus:border-[#c58b18]"
          />

          <div class="flex justify-between border-t pt-3 font-bold">
            <span>Total</span>
            <span>{{ formatPrice(cartTotal) }}</span>
          </div>

          <button class="w-full rounded-lg bg-[#d9a52c] py-3 font-bold text-white">
            Continue to payment
          </button>
        </form>
      </template>

      <!-- Bank transfer -->
      <template v-else-if="step === 'payment'">
        <h3 class="text-2xl font-extrabold">Bank transfer</h3>

        <p class="mt-2 text-sm text-neutral-600">
          Transfer the exact amount to the account below.
        </p>

        <div class="mt-5 space-y-3 rounded-xl bg-[#fbf6e9] p-4 text-sm">
          <p>
            <span class="block text-xs text-neutral-500">Bank</span>
            <strong>{{ storeConfig.bankName }}</strong>
          </p>

          <p>
            <span class="block text-xs text-neutral-500">Account name</span>
            <strong>{{ storeConfig.accountName }}</strong>
          </p>

          <div>
            <span class="block text-xs text-neutral-500">Account number</span>

            <div class="flex items-center justify-between gap-2">
              <strong class="text-lg">
                {{ storeConfig.accountNumber }}
              </strong>

              <button
                @click="copyAccountNumber"
                class="flex items-center gap-1 text-xs font-bold text-[#a8730b]"
              >
                <Copy :size="14" />
                {{ copied ? "Copied" : "Copy" }}
              </button>
            </div>
          </div>
        </div>

        <p class="mt-4 flex justify-between font-bold">
          <span>Amount</span>
          <span>{{ formatPrice(cartTotal) }}</span>
        </p>

        <button
          @click="step = 'confirmation'"
          class="mt-5 w-full rounded-lg bg-[#d9a52c] py-3 font-bold text-white"
        >
          I've made payment
        </button>
      </template>

      <!-- Receipt upload -->
      <template v-else-if="!submitted">
        <h3 class="text-2xl font-extrabold">Upload receipt</h3>

        <p class="mt-2 text-sm text-neutral-600">
          Add your transfer reference and payment receipt.
        </p>

        <form class="mt-5 space-y-4" @submit.prevent="submitReceipt">
          <input
            v-model="paymentReference"
            required
            placeholder="Transaction reference"
            class="w-full rounded-xl border border-neutral-200 px-4 py-3 outline-none focus:border-[#c58b18]"
          />

          <label
            class="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#c58b18] p-4 text-sm"
          >
            <Upload class="text-[#a8730b]" :size="19" />

            <span>
              {{ receiptFile?.name ?? "Choose receipt file" }}
            </span>

            <input
              class="hidden"
              type="file"
              accept="image/*,.pdf"
              required
              @change="selectReceipt"
            />
          </label>

          <button class="w-full rounded-lg bg-[#d9a52c] py-3 font-bold text-white">
            Submit details
          </button>
        </form>
      </template>

      <!-- Confirmation -->
      <div v-else class="py-6 text-center">
        <Check :size="36" class="mx-auto text-green-600" />

        <h3 class="mt-3 text-2xl font-extrabold">Thank you!</h3>

        <p class="mt-2 text-sm text-neutral-600">
          Your payment details have been recorded in this demo. Connect a backend to send
          orders and receipts to the store.
        </p>

        <button
          @click="closeCheckout"
          class="mt-5 rounded-lg bg-[#d9a52c] px-8 py-3 font-bold text-white"
        >
          Close
        </button>
      </div>
    </div>
  </BaseModal>
</template>
