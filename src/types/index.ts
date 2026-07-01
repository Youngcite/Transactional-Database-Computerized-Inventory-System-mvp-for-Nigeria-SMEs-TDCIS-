export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  parentId?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  categoryId: string;
  sku: string;
  isFeatured: boolean;
  isNewArrival: boolean;
  stockQuantity: number;
  lowStockThreshold: number;
  images: ProductImage[];
  metadata?: Record<string, any>;
  createdAt: string;
}

export interface ProductImage {
  id: string;
  productId: string;
  url: string;
  isMain: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
  product: Product;
}

export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface Order {
  id: string;
  customerId: string; // 'guest' for guest orders
  customerEmail?: string;
  customerName?: string;
  status: OrderStatus;
  totalAmount: number;
  shippingAddress: string;
  shippingCity: string;
  shippingState: string;
  shippingPhone: string;
  paymentMethod: 'card' | 'bank_transfer' | 'whatsapp';
  paymentStatus: 'pending' | 'paid' | 'failed';
  paymentReference?: string;
  trackingNumber?: string;
  items: OrderItem[];
  createdAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  product?: Product;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: 'customer' | 'admin' | 'staff';
  phoneNumber?: string;
  address?: string;
}

export interface InventoryTransaction {
  id: string;
  productId: string;
  transactionType: 'in' | 'out' | 'adjustment' | 'return';
  quantity: number;
  reason?: string;
  referenceId?: string;
  createdAt: string;
  createdBy: string;
}
