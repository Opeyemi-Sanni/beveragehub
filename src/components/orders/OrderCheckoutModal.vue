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
  submitOrder: (details: {
    customer: CustomerDetails;
    paymentReference: string;
    receiptFile: File;
    cart: CartItem[];
    total: number;
  }) => Promise<void>;
}>();

const emit = defineEmits<{
  close: [];
}>();

const step = ref<"checkout" | "payment" | "confirmation">("checkout");

const customer = ref<CustomerDetails>({
  name: "",
  phone: "",
  address: "",
});

const paymentReference = ref("");
const receiptFile = ref<File | null>(null);
const receiptError = ref("");
const copied = ref(false);
const submitted = ref(false);
const submitting = ref(false);
const submitError = ref("");

function selectReceipt(event: Event) {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0] ?? null;

  if (file && !file.type.startsWith("image/")) {
    receiptFile.value = null;
    receiptError.value = "Please upload an image. For a PDF or other file, take a screenshot and upload it instead.";
    target.value = "";
    return;
  }

  receiptFile.value = file;
  receiptError.value = "";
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

async function submitReceipt() {
  if (!receiptFile.value || submitting.value) return;

  submitting.value = true;
  submitError.value = "";

  try {
    await props.submitOrder({
      customer: { ...customer.value },
      paymentReference: paymentReference.value,
      receiptFile: receiptFile.value,
      cart: props.cart,
      total: props.cartTotal,
    });

    submitted.value = true;
  } catch (error) {
    console.error("Failed to send the order email:", error);
    const message =
      error instanceof Error
        ? error.message
        : typeof error === "object" &&
            error !== null &&
            "text" in error &&
            typeof error.text === "string"
          ? error.text
          : "Please check your connection and EmailJS settings, then try again.";
    submitError.value = `Unable to send the order email. ${message}`;
  } finally {
    submitting.value = false;
  }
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
            placeholder="Phone number (WhatsApp)"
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
          Only images are accepted. If your receipt is a PDF or another file type,
          take a screenshot and upload the screenshot instead.
        </p>

        <form class="mt-5 space-y-4" @submit.prevent="submitReceipt">
          <!-- <input
            v-model="paymentReference"
            required
            placeholder="Transaction reference"
            class="w-full rounded-xl border border-neutral-200 px-4 py-3 outline-none focus:border-[#c58b18]"
          /> -->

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
              accept="image/*"
              required
              @change="selectReceipt"
            />
          </label>

          <p v-if="receiptError" class="text-sm text-red-600" role="alert">
            {{ receiptError }}
          </p>

          <p v-if="submitError" class="text-sm text-red-600" role="alert">
            {{ submitError }}
          </p>

          <button
            :disabled="submitting"
            class="w-full rounded-lg bg-[#d9a52c] py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {{ submitting ? "Sending..." : "Submit details" }}
          </button>
        </form>
      </template>

      <!-- Confirmation -->
      <div v-else class="py-6 text-center">
        <Check :size="36" class="mx-auto text-green-600" />

        <h3 class="mt-3 text-2xl font-extrabold">Thank you!</h3>

        <p class="mt-2 text-sm text-neutral-600">
          Your order details and payment receipt have been emailed to the store.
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
