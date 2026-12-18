export interface OrderItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Customer {
  name: string;
  email: string;
  phone: string;
}

export interface Order {
  id: string;
  customer: Customer;
  items: OrderItem[];
  total: number;
  paymentStatus: "Pending" | "Paid" | "Failed";
  orderStatus: "Processing" | "Confirmed" | "Delivered" | "Cancelled";
  createdAt: string;
}
