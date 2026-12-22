import type { Order } from "../types/order";

const STORAGE_KEY = "The Bottle Bureau_orders";

export const orderStorage = {
  // Get all saved orders
  getAll(): Order[] {
    try {
      const orders = localStorage.getItem(STORAGE_KEY);
      return orders ? (JSON.parse(orders) as Order[]) : [];
    } catch {
      return [];
    }
  },

  // Save a new order
  save(order: Order): void {
    const orders = this.getAll();

    orders.unshift(order);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  },

  // Get orders belonging to a customer
  getByEmail(email: string): Order[] {
    return this.getAll().filter(
      (order) =>
        order.customer.email.toLowerCase() === email.trim().toLowerCase(),
    );
  },

  // Find an individual order
  getById(id: string): Order | undefined {
    return this.getAll().find((order) => order.id === id);
  },

  // Update an existing order
  update(id: string, updates: Partial<Order>): void {
    const orders = this.getAll();

    const updatedOrders = orders.map((order) =>
      order.id === id ? { ...order, ...updates } : order,
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedOrders));
  },

  // Delete an order
  delete(id: string): void {
    const orders = this.getAll().filter((order) => order.id !== id);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  },
};
