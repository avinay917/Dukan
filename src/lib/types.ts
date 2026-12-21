export type CategoryId =
  | "all"
  | "electronics"
  | "fashion"
  | "home"
  | "groceries"
  | "footwear";

export interface Category {
  id: CategoryId;
  name: string;
  tagline: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<CategoryId, "all">;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
  stock: number;
  variants?: string[];
  description: string;
  highlights: string[];
  deliveryEstimate: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export type OrderStatus =
  | "Placed"
  | "Packed"
  | "Shipped"
  | "Out for Delivery"
  | "Delivered";

export interface Address {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Order {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  paymentMethod: "UPI" | "Card" | "COD";
  status: OrderStatus;
  address: Address;
  couponCode?: string;
}

export interface Coupon {
  code: string;
  description: string;
  type: "percent" | "flat";
  value: number;
  minOrder: number;
}
