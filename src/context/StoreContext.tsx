"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { COUPONS, INITIAL_ORDERS, INITIAL_PRODUCTS } from "@/lib/catalog";
import {
  Address,
  CartItem,
  CategoryId,
  Order,
  OrderStatus,
  Product,
} from "@/lib/types";

interface StoreContextValue {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  searchQuery: string;
  selectedCategory: CategoryId;
  pincode: string;
  cartOpen: boolean;
  appliedCoupon: string | null;
  toastMessage: string | null;
  setSearchQuery: (q: string) => void;
  setSelectedCategory: (cat: CategoryId) => void;
  setPincode: (pin: string) => void;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, variant?: string) => void;
  removeFromCart: (productId: string, variant?: string) => void;
  updateCartQty: (productId: string, quantity: number, variant?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  placeOrder: (params: {
    address: Address;
    paymentMethod: "UPI" | "Card" | "COD";
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addProduct: (product: Omit<Product, "id">) => void;
  deleteProduct: (productId: string) => void;
  updateProductStock: (productId: string, stock: number) => void;
  showToast: (msg: string) => void;
  cartSubtotal: number;
  cartDiscount: number;
  cartDeliveryFee: number;
  cartTotal: number;
  cartCount: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEY = "dukan_store_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");
  const [pincode, setPincode] = useState("560038");
  const [cartOpen, setCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.products) && parsed.products.length > 0) {
          setProducts(parsed.products);
        }
        if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        if (Array.isArray(parsed.wishlist)) setWishlist(parsed.wishlist);
        if (Array.isArray(parsed.orders) && parsed.orders.length > 0) {
          setOrders(parsed.orders);
        }
        if (typeof parsed.pincode === "string") setPincode(parsed.pincode);
        if (typeof parsed.appliedCoupon === "string") {
          setAppliedCoupon(parsed.appliedCoupon);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          products,
          cart,
          wishlist,
          orders,
          pincode,
          appliedCoupon,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [products, cart, wishlist, orders, pincode, appliedCoupon, hydrated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const addToCart = (product: Product, quantity = 1, variant?: string) => {
    const chosenVariant = variant ?? product.variants?.[0];
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedVariant === chosenVariant
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(product.stock, next[idx].quantity + quantity),
        };
        return next;
      }
      return [...prev, { product, quantity, selectedVariant: chosenVariant }];
    });
    showToast(`Added "${product.name}" to cart`);
  };

  const removeFromCart = (productId: string, variant?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.selectedVariant === variant)
      )
    );
  };

  const updateCartQty = (
    productId: string,
    quantity: number,
    variant?: string
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, variant);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedVariant === variant
          ? { ...item, quantity: Math.min(item.product.stock, quantity) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      showToast(exists ? "Removed from wishlist" : "Saved to wishlist");
      return next;
    });
  };

  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const activeCouponObj = appliedCoupon
    ? COUPONS.find((c) => c.code === appliedCoupon)
    : null;

  const cartDiscount =
    activeCouponObj && cartSubtotal >= activeCouponObj.minOrder
      ? activeCouponObj.type === "percent"
        ? Math.round((cartSubtotal * activeCouponObj.value) / 100)
        : activeCouponObj.value
      : 0;

  const cartDeliveryFee =
    cartSubtotal === 0 || cartSubtotal >= 999 ? 0 : 79;

  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + cartDeliveryFee);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    const found = COUPONS.find((c) => c.code === clean);
    if (!found) {
      return { ok: false, message: "Invalid coupon. Try DUKAN10 or WELCOME200." };
    }
    if (cartSubtotal < found.minOrder) {
      return {
        ok: false,
        message: `Minimum order ₹${found.minOrder} required for ${found.code}.`,
      };
    }
    setAppliedCoupon(found.code);
    showToast(`Coupon ${found.code} applied!`);
    return { ok: true, message: `${found.code} applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const placeOrder = ({
    address,
    paymentMethod,
  }: {
    address: Address;
    paymentMethod: "UPI" | "Card" | "COD";
  }): Order => {
    const newOrder: Order = {
      id: `DK-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: new Date().toISOString(),
      items: [...cart],
      subtotal: cartSubtotal,
      discount: cartDiscount,
      deliveryFee: cartDeliveryFee,
      total: cartTotal,
      paymentMethod,
      status: "Placed",
      address,
      couponCode: appliedCoupon ?? undefined,
    };

    // Deduct stock
    setProducts((prev) =>
      prev.map((prod) => {
        const boughtQty = cart
          .filter((c) => c.product.id === prod.id)
          .reduce((s, c) => s + c.quantity, 0);
        return boughtQty > 0
          ? { ...prod, stock: Math.max(0, prod.stock - boughtQty) }
          : prod;
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    showToast(`Order ${newOrder.id} placed successfully!`);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
    );
    showToast(`Order ${orderId} updated to ${status}`);
  };

  const addProduct = (product: Omit<Product, "id">) => {
    const created: Product = {
      ...product,
      id: `prod-${Date.now()}`,
    };
    setProducts((prev) => [created, ...prev]);
    showToast(`Added "${created.name}" to catalog`);
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    showToast("Product removed from catalog");
  };

  const updateProductStock = (productId: string, stock: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, stock: Math.max(0, stock) } : p
      )
    );
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        orders,
        searchQuery,
        selectedCategory,
        pincode,
        cartOpen,
        appliedCoupon,
        toastMessage,
        setSearchQuery,
        setSelectedCategory,
        setPincode,
        setCartOpen,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        toggleWishlist,
        applyCoupon,
        removeCoupon,
        placeOrder,
        updateOrderStatus,
        addProduct,
        deleteProduct,
        updateProductStock,
        showToast,
        cartSubtotal,
        cartDiscount,
        cartDeliveryFee,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
