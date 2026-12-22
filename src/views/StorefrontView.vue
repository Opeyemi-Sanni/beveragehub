<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch, nextTick } from "vue";
import emailjs from "@emailjs/browser";

import { products as inventoryProducts } from "../data/products";
import type { Product, CartItem } from "../types/product";
import { formatPrice } from "../utils/formatPrice";
import { storeConfig } from "../config/store";

import OrderCartDrawer from "../components/orders/OrderCartDrawer.vue";
import OrderCheckoutModal from "../components/orders/OrderCheckoutModal.vue";
import ProductDetailsModal from "../components/product/ProductDetailsModal.vue";

import {
  ShoppingCart,
  Phone,
  MessageCircle,
  Wine,
  Martini,
  Beer,
  GlassWater,
  Search,
  ChevronRight,
  ShoppingBag,
  ArrowRight,
  Mail,
  MapPin,
} from "lucide-vue-next";

const activeCategory = ref("All");

const categories = [
  { name: "Wines", icon: Wine },
  { name: "Champagnes", icon: Martini },
  { name: "Whiskies", icon: GlassWater },
  { name: "Cognacs", icon: Beer },
];

// Inventory
const products = ref<Product[]>(inventoryProducts.filter((product) => product.inStock));

// Navigation
const currentPath = ref(window.location.pathname);
const isShopPage = computed(() => currentPath.value === "/shop");

// Search and filters
const searchQuery = ref("");

const shopCategoryOptions = computed(() => [
  "All",
  ...new Set(products.value.map((product) => product.category)),
]);

const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  const selected = activeCategory.value.toLowerCase();

  return products.value.filter((product) => {
    const category = product.category.toLowerCase();

    const matchesCategory =
      activeCategory.value === "All" ||
      (selected === "wines" && category.includes("wine")) ||
      (selected === "champagnes" &&
        (category.includes("champagne") || category.includes("sparkling"))) ||
      (selected === "whiskies" &&
        (category.includes("whisky") || category.includes("whiskey"))) ||
      (selected === "cognacs" && category.includes("cognac")) ||
      category === selected;

    const matchesSearch =
      !query || `${product.name} ${product.category}`.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });
});

async function goToContact() {
  // If the customer is on the Shop page, return to Home.
  if (window.location.pathname !== "/") {
    window.history.pushState({}, "", "/");
    currentPath.value = "/";

    // Reset the shop filters.
    activeCategory.value = "All";
    searchQuery.value = "";
  }

  // Wait for Vue to update the page.
  await nextTick();

  // Scroll directly to the Contact section.
  document.getElementById("contact")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

const visibleProducts = computed(() =>
  isShopPage.value ? filteredProducts.value : filteredProducts.value.slice(0, 8)
);

// Cart persistence
function getSavedCart(): CartItem[] {
  try {
    const savedCart = localStorage.getItem("The Bottle Bureau_cart");
    return savedCart ? (JSON.parse(savedCart) as CartItem[]) : [];
  } catch {
    return [];
  }
}

const cart = ref<CartItem[]>(getSavedCart());

watch(
  cart,
  (items) => {
    if (items.length) {
      localStorage.setItem("The Bottle Bureau_cart", JSON.stringify(items));
    } else {
      localStorage.removeItem("The Bottle Bureau_cart");
    }
  },
  { deep: true }
);

const cartCount = computed(() =>
  cart.value.reduce((total, item) => total + item.quantity, 0)
);

const cartTotal = computed(() =>
  cart.value.reduce((total, item) => total + item.product.price * item.quantity, 0)
);

// Component visibility
const selectedProduct = ref<Product | null>(null);
const cartOpen = ref(false);
const checkoutOpen = ref(false);

const whatsappUrl = `https://wa.me/${storeConfig.whatsappNumber}`;

const instagramUrl = "https://www.instagram.com/_thebottlebureau/";

// Navigation functions
function navigate(path: "/" | "/shop") {
  if (window.location.pathname !== path) {
    window.history.pushState({}, "", path);
  }

  currentPath.value = path;

  if (path === "/") {
    activeCategory.value = "All";
    searchQuery.value = "";
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handlePopState() {
  currentPath.value = window.location.pathname;

  if (currentPath.value === "/") {
    activeCategory.value = "All";
    searchQuery.value = "";
  }
}

function selectCategory(category: string) {
  activeCategory.value = category;
  navigate("/shop");
}

onMounted(() => {
  window.addEventListener("popstate", handlePopState);
});

onBeforeUnmount(() => {
  window.removeEventListener("popstate", handlePopState);
});

// Cart functions
function addToCart(product: Product) {
  const existing = cart.value.find((item) => item.product.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.value.push({ product, quantity: 1 });
  }

  selectedProduct.value = null;
  cartOpen.value = true;
}

function updateQuantity(productId: number, amount: number) {
  const item = cart.value.find((entry) => entry.product.id === productId);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart.value = cart.value.filter((entry) => entry.product.id !== productId);
  }
}

function openCheckout() {
  if (!cart.value.length) return;

  cartOpen.value = false;
  checkoutOpen.value = true;
}

function closeCheckout() {
  checkoutOpen.value = false;
}

type OrderSubmission = {
  customer: { name: string; phone: string; address: string };
  paymentReference: string;
  receiptFile: File;
  cart: CartItem[];
  total: number;
};

function escapeEmailHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.addEventListener(
      "load",
      () => {
        if (typeof reader.result === "string") {
          resolve(reader.result);
        } else {
          reject(new Error("Could not read the payment receipt image."));
        }
      },
      { once: true }
    );
    reader.addEventListener(
      "error",
      () => reject(reader.error ?? new Error("Could not read the payment receipt image.")),
      { once: true }
    );
    reader.readAsDataURL(file);
  });
}

async function handleOrderSubmission(details: OrderSubmission): Promise<void> {
  const emailjsConfig = [
    storeConfig.emailjsServiceId,
    storeConfig.emailjsTemplateId,
    storeConfig.emailjsPublicKey,
  ];

  if (emailjsConfig.some((value) => value.startsWith("YOUR_EMAILJS_"))) {
    throw new Error("EmailJS is not configured. Update its IDs and public key in src/config/store.ts.");
  }

  const receiptAttachment = await readFileAsDataUrl(details.receiptFile);

  await emailjs.send(
    storeConfig.emailjsServiceId,
    storeConfig.emailjsTemplateId,
    {
      customer_name: escapeEmailHtml(details.customer.name),
      customer_phone: escapeEmailHtml(details.customer.phone),
      delivery_address: escapeEmailHtml(details.customer.address),
      order_items: details.cart
        .map(
          (item) =>
            `${escapeEmailHtml(item.product.name)} (quantity: ${item.quantity})`
        )
        .join(", "),
      order_total: Math.round(details.total).toLocaleString("en-NG"),
      order_date: new Intl.DateTimeFormat("en-NG", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date()),
      receipt_attachment: receiptAttachment,
      receipt_file_name: escapeEmailHtml(details.receiptFile.name),
      receipt_content_type: details.receiptFile.type,
    },
    { publicKey: storeConfig.emailjsPublicKey }
  );

  cart.value = [];
}
</script>

<template>
  <div class="min-h-screen bg-white text-[#111111]">
    <!-- Header -->
    <header
      class="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur"
    >
      <div
        class="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 lg:px-10"
      >
        <a
          href="/"
          @click.prevent="navigate('/')"
          class="flex shrink-0 items-center gap-2.5"
        >
          <span
            class="flex w-40 items-center justify-center"
          >
            <img
              src="/public/images/the-bottle-bureau-logo.png"
              alt="The Bottle Bureau logo"
              class="h-full w-full object-contain"
            />
          </span>
        </a>

        <nav class="hidden items-center gap-10 text-sm font-medium lg:flex">
          <a href="/" @click.prevent="navigate('/')">Home</a>
          <a href="/shop" @click.prevent="navigate('/shop')">Shop</a>
          <a
            href="/#contact"
            @click.prevent="goToContact"
            class="transition hover:text-[#b17b13]"
          >
            Contact
          </a>
        </nav>

        <div class="flex items-center gap-3">
          <a
            :href="`tel:${storeConfig.phoneInternational}`"
            class="hidden items-center gap-2 text-sm font-semibold xl:flex"
          >
            <Phone :size="18" />
            {{ storeConfig.phoneDisplay }}
          </a>

          <a
            :href="whatsappUrl"
            target="_blank"
            rel="noreferrer"
            class="hidden items-center gap-2 text-sm sm:flex"
          >
            <MessageCircle :size="19" class="text-green-600" />
            WhatsApp
          </a>

          <a
            :href="instagramUrl"
            target="_blank"
            rel="noreferrer"
            class="hidden items-center gap-2 text-sm sm:flex"
          >
            <MessageCircle :size="20" class="text-pink-600" />
            Instagram
          </a>

          <button
            @click="cartOpen = true"
            aria-label="Open cart"
            class="relative rounded-full border border-neutral-200 p-3"
          >
            <ShoppingCart :size="20" />

            <span
              v-if="cartCount"
              class="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d9a52c] px-1 text-xs font-bold text-white"
            >
              {{ cartCount }}
            </span>
          </button>
        </div>
      </div>
    </header>

    <!-- Main storefront -->
    <main>
      <section
        v-if="!isShopPage"
        id="home"
        class="relative overflow-hidden border-b border-neutral-100"
      >
        <div
          class="mx-auto grid max-w-[1440px] items-center px-5 lg:min-h-[460px] lg:grid-cols-[.88fr_1.12fr] lg:px-10"
        >
          <div class="relative z-10 py-14 lg:py-16">
            <p
              class="mb-5 flex items-center gap-4 text-[13px] font-bold uppercase tracking-[.34em] text-[#b77b08]"
            >
              Premium drinks
              <span class="h-[2px] w-16 bg-[#c58b18]"></span>
            </p>

            <h1
              class="max-w-[650px] font-serif text-[42px] font-bold leading-[1.04] tracking-[-.04em] sm:text-5xl lg:text-[58px]"
            >
              Exceptional drinks
              <br />
              for every occasion.
            </h1>

            <p
              class="mt-5 max-w-[560px] text-[16px] leading-7 text-neutral-700 sm:text-lg"
            >
              Wines, spirits, beers and everyday favourites — selected for celebrations,
              gifting and every moment.
            </p>

            <div class="mt-8 flex flex-wrap gap-4">
              <a
                href="shop"
                class="inline-flex items-center gap-3 rounded-xl border border-[#c58b18] bg-[#d9a52c] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#bd891c]"
              >
                <ShoppingBag :size="19" />
                Shop Our Collection
                <ArrowRight :size="18" />
              </a>

              <a
                :href="whatsappUrl"
                target="_blank"
                rel="noreferrer"
                class="inline-flex items-center gap-3 rounded-xl border border-neutral-400 bg-white px-7 py-3.5 text-sm font-bold transition hover:border-green-600"
              >
                <MessageCircle :size="20" />
                Chat on WhatsApp
              </a>

              <a
                :href="instagramUrl"
                target="_blank"
                rel="noreferrer"
                class="inline-flex items-center gap-3 rounded-xl border border-neutral-400 bg-white px-7 py-3.5 text-sm font-bold transition hover:border-[#c58b18]"
              >
                <MessageCircle :size="20" />
                Follow on Instagram
              </a>
            </div>
          </div>

          <div
            class="relative -mx-5 h-[300px] overflow-hidden sm:h-[380px] lg:mx-0 lg:h-[460px]"
          >
            <img
              src="/images/products/home-page.png"
              alt="A selection of premium drinks"
              class="h-full w-full object-cover object-[58%_center]"
            />
          </div>
        </div>
      </section>

      <!-- Your existing hero section goes here -->

      <section
        v-if="!isShopPage"
        class="mx-auto grid max-w-[1440px] grid-cols-2 border-b border-neutral-200 px-5 py-5 sm:grid-cols-4 lg:px-10 lg:py-6"
      >
        <button
          v-for="category in categories"
          :key="category.name"
          @click="selectCategory(category.name)"
          class="group flex flex-col items-center justify-center gap-2 border-neutral-200 py-2 transition hover:text-[#b17b13] sm:border-r last:border-r-0"
        >
          <component
            :is="category.icon"
            :size="34"
            :stroke-width="1.25"
            class="text-[#9c6b17] transition group-hover:-translate-y-1"
          />

          <span class="text-[15px] font-medium">
            {{ category.name }}
          </span>
        </button>
      </section>

      <section class="mx-auto max-w-[1440px] px-5 py-12 lg:px-10">
        <div class="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-[#a8730b]">
              Our collection
            </p>

            <h2 class="mt-2 text-3xl font-extrabold">
              {{ isShopPage ? "All Drinks" : "Explore Our Drinks" }}
            </h2>

            <p class="mt-2 text-sm text-neutral-500">
              {{
                isShopPage
                  ? "Explore our complete drinks collection."
                  : "Browse a selection of our available drinks."
              }}
            </p>
          </div>

          <label
            class="flex w-full items-center gap-3 rounded-xl border border-neutral-300 px-4 py-3 sm:max-w-[470px]"
          >
            <Search :size="21" />

            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search for a drink..."
              class="w-full bg-transparent text-sm outline-none"
            />
          </label>
        </div>

        <!-- Category filters -->
        <div v-if="isShopPage" class="mb-6 flex gap-2 overflow-x-auto pb-2">
          <button
            v-for="category in shopCategoryOptions"
            :key="category"
            @click="activeCategory = category"
            :class="[
              'shrink-0 rounded-full border px-4 py-2 text-sm transition',
              activeCategory === category
                ? 'border-[#d9a52c] bg-[#d9a52c] text-white'
                : 'border-neutral-300 bg-white hover:border-[#c58b18]',
            ]"
          >
            {{ category }}
          </button>
        </div>

        <!-- Product collection -->
        <div
          v-if="visibleProducts.length"
          class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
        >
          <article
            v-for="product in visibleProducts"
            :key="product.id"
            class="group flex min-h-[208px] items-center gap-3 overflow-hidden rounded-xl border border-neutral-200 bg-white p-3 transition hover:border-[#d7b45f] hover:shadow-md"
          >
            <button
              @click="selectedProduct = product"
              class="flex h-[174px] w-[42%] shrink-0 items-center justify-center rounded-lg"
              :aria-label="`View ${product.name} details`"
            >
              <img
                :src="product.image"
                :alt="`${product.name} bottle`"
                loading="lazy"
                class="h-full w-full object-contain transition duration-300 group-hover:scale-[1.04]"
              />
            </button>

            <div class="flex min-w-0 flex-1 flex-col self-stretch justify-center py-1">
              <span
                class="mb-2 inline-flex w-fit rounded-md bg-green-100 px-2 py-1 text-[10px] font-semibold text-green-800"
              >
                In Stock
              </span>

              <button
                @click="selectedProduct = product"
                class="text-left text-[13px] font-bold hover:text-[#a8730b]"
              >
                {{ product.name }}
              </button>

              <span class="mt-1 text-[11px] text-neutral-600">
                {{ product.category }}
                <span class="mx-0.5">•</span>
                {{ product.size || "700ml" }}
              </span>

              <div class="mt-auto flex items-end justify-between gap-1 pt-3">
                <span class="text-[15px] font-extrabold">
                  {{ formatPrice(product.price) }}
                </span>

                <button
                  @click="addToCart(product)"
                  :aria-label="`Add ${product.name} to cart`"
                  class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#c58b18] text-[#a8730b] transition hover:bg-[#d9a52c] hover:text-white"
                >
                  <ShoppingCart :size="17" />
                </button>
              </div>
            </div>
          </article>
        </div>

        <p
          v-else
          class="rounded-xl border border-dashed border-neutral-300 py-12 text-center text-sm text-neutral-500"
        >
          No drinks found. Try another search or category.
        </p>

        <!-- View all -->
        <div
          v-if="!isShopPage && filteredProducts.length > 8"
          class="mt-8 flex justify-center"
        >
          <button
            @click="navigate('/shop')"
            class="rounded-lg border border-[#c58b18] px-6 py-3 text-sm font-semibold transition hover:bg-[#d9a52c] hover:text-white"
          >
            View all {{ filteredProducts.length }} drinks
            <ChevronRight :size="17" class="inline" />
          </button>
        </div>

        <div v-if="isShopPage" class="mt-8 flex justify-center">
          <button
            @click="navigate('/')"
            class="rounded-lg border border-neutral-300 px-6 py-3 text-sm font-semibold"
          >
            Back to Home
          </button>
        </div>
      </section>

      <!-- Your existing contact section goes here -->

<section id="contact" class="scroll-mt-24 border-t border-neutral-200 bg-[#faf9f6]">
  <div
    class="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-5 py-8 sm:flex-row sm:items-center lg:px-10"
  >
    <div>
      <p class="text-xs font-bold uppercase tracking-[.2em] text-[#a8730b]">
        We're here to help
      </p>

      <h2 class="mt-1 text-xl font-bold">
        Need help with an order?
      </h2>
    </div>

    <div class="flex flex-col gap-4 sm:items-end">
      <!-- Contact details -->
      <div class="flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold">
        <a
          :href="`tel:${storeConfig.phoneInternational}`"
          class="inline-flex items-center gap-2"
        >
          <Phone :size="18" class="text-[#a8730b]" />
          {{ storeConfig.phoneDisplay }}
        </a>

        <a
          :href="whatsappUrl"
          target="_blank"
          rel="noreferrer"
          class="inline-flex items-center gap-2"
        >
          <MessageCircle :size="18" class="text-green-600" />
          WhatsApp
        </a>

        <a
          :href="`mailto:${storeConfig.email}`"
          class="inline-flex items-center gap-2"
        >
          <Mail :size="18" class="text-[#a8730b]" />
          {{ storeConfig.email }}
        </a>
      </div>

      <!-- Business address -->
      <p class="flex items-start gap-2 text-sm leading-6 text-neutral-600 sm:text-right">
        <MapPin
          :size="19"
          class="mt-0.5 shrink-0 text-[#a8730b]"
        />
        <span>
          First Floor, N & A Plaza, Opposite Ojaja Mall,
          Ogombo Road, Abraham Adesanya, Ajah.
        </span>
      </p>
    </div>
  </div>
</section>
    </main>

    <!-- Footer -->
    <footer
      class="border-t border-neutral-100 px-5 py-5 text-center text-xs text-neutral-500"
    >
      © {{ new Date().getFullYear() }} {{ storeConfig.name }}. All rights reserved.
    </footer>

    <!-- Floating WhatsApp -->
    <a
      :href="whatsappUrl"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      class="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#16a34a] text-white shadow-lg"
    >
      <MessageCircle :size="27" />
    </a>

    <!-- Reusable feature components -->
    <OrderCartDrawer
      :open="cartOpen"
      :cart="cart"
      @close="cartOpen = false"
      @update-quantity="updateQuantity"
      @checkout="openCheckout"
    />

    <ProductDetailsModal
      :product="selectedProduct"
      @close="selectedProduct = null"
      @add-to-cart="addToCart"
    />

    <OrderCheckoutModal
      :open="checkoutOpen"
      :cart="cart"
      :cart-total="cartTotal"
      :store-config="storeConfig"
      :submit-order="handleOrderSubmission"
      @close="closeCheckout"
    />
  </div>
</template>
