"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { COUPONS, INITIAL_ORDERS, INITIAL_PRODUCTS } from "@/lib/catalog";
import {
  Address,
  AppNotification,
  CartItem,
  CategoryId,
  Order,
  OrderStatus,
  Product,
  SavedAddress,
  UserProfile,
} from "@/lib/types";

interface RegisteredAccount extends UserProfile {
  password: string;
}

interface StoreContextValue {
  hydrated: boolean;
  hasSeenOnboarding: boolean;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  user: UserProfile | null;
  savedAddresses: SavedAddress[];
  notifications: AppNotification[];
  sellerUnlocked: boolean;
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
  registerAccount: (
    data: UserProfile & { password: string }
  ) => { ok: boolean; message: string };
  authenticateUser: (
    identifier: string,
    password: string
  ) => { ok: boolean; message: string };
  resetAccountPassword: (
    identifier: string,
    newPassword: string
  ) => { ok: boolean; message: string };
  loginUser: (profile: UserProfile) => void;
  logoutUser: () => void;
  addSavedAddress: (addr: Omit<SavedAddress, "id">) => void;
  deleteSavedAddress: (id: string) => void;
  unlockSeller: (pin: string) => boolean;
  lockSeller: () => void;
  markAllNotificationsRead: () => void;
  showToast: (msg: string) => void;
  cartSubtotal: number;
  cartDiscount: number;
  cartDeliveryFee: number;
  cartTotal: number;
  cartCount: number;
  unreadNotifications: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEY = "dukan_store_v3";

const DEFAULT_ADDRESSES: SavedAddress[] = [
  {
    id: "addr-1",
    label: "Home",
    fullName: "Aarav Sharma",
    phone: "+91 98765 43210",
    street: "42 Indiranagar 100ft Road",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560038",
    isDefault: true,
  },
];

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: "notif-welcome",
    title: "Welcome to Dukan!",
    message: "Use code DUKAN10 at checkout for 10% off on orders above ₹1,000.",
    createdAt: new Date().toISOString(),
    read: false,
  },
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredAccount[]>(
    []
  );
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [savedAddresses, setSavedAddresses] =
    useState<SavedAddress[]>(DEFAULT_ADDRESSES);
  const [notifications, setNotifications] = useState<AppNotification[]>(
    INITIAL_NOTIFICATIONS
  );
  const [sellerUnlocked, setSellerUnlocked] = useState(false);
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
        if (typeof parsed.hasSeenOnboarding === "boolean") {
          setHasSeenOnboarding(parsed.hasSeenOnboarding);
        }
        if (Array.isArray(parsed.registeredUsers)) {
          setRegisteredUsers(parsed.registeredUsers);
        }
        if (Array.isArray(parsed.products) && parsed.products.length > 0) {
          setProducts(parsed.products);
        }
        if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        if (Array.isArray(parsed.wishlist)) setWishlist(parsed.wishlist);
        if (Array.isArray(parsed.orders) && parsed.orders.length > 0) {
          setOrders(parsed.orders);
        }
        if (parsed.user) setUser(parsed.user);
        if (
          Array.isArray(parsed.savedAddresses) &&
          parsed.savedAddresses.length > 0
        ) {
          setSavedAddresses(parsed.savedAddresses);
        }
        if (Array.isArray(parsed.notifications)) {
          setNotifications(parsed.notifications);
        }
        if (typeof parsed.sellerUnlocked === "boolean") {
          setSellerUnlocked(parsed.sellerUnlocked);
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
          hasSeenOnboarding,
          registeredUsers,
          products,
          cart,
          wishlist,
          orders,
          user,
          savedAddresses,
          notifications,
          sellerUnlocked,
          pincode,
          appliedCoupon,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [
    hasSeenOnboarding,
    registeredUsers,
    products,
    cart,
    wishlist,
    orders,
    user,
    savedAddresses,
    notifications,
    sellerUnlocked,
    pincode,
    appliedCoupon,
    hydrated,
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const completeOnboarding = () => {
    setHasSeenOnboarding(true);
  };

  const resetOnboarding = () => {
    setHasSeenOnboarding(false);
  };

  const pushNotification = (title: string, message: string) => {
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title,
        message,
        createdAt: new Date().toISOString(),
        read: false,
      },
      ...prev,
    ]);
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
  const unreadNotifications = notifications.filter((n) => !n.read).length;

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
    pushNotification(
      `Order ${newOrder.id} Confirmed`,
      `Your order of ₹${newOrder.total.toLocaleString("en-IN")} via ${paymentMethod} has been placed.`
    );
    showToast(`Order ${newOrder.id} placed successfully!`);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
    );
    pushNotification(
      `Order ${orderId} Updated`,
      `Your order status is now "${status}".`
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

  const loginUser = (profile: UserProfile) => {
    setUser(profile);
    if (profile.role === "seller") {
      setSellerUnlocked(true);
    }
    showToast(`Welcome, ${profile.name}!`);
  };

  const registerAccount = (data: UserProfile & { password: string }) => {
    const exists = registeredUsers.some(
      (u) =>
        u.email.toLowerCase() === data.email.trim().toLowerCase() ||
        u.phone.trim() === data.phone.trim()
    );
    if (exists) {
      return {
        ok: false,
        message: "Account already exists with this email or phone.",
      };
    }
    const newAcc: RegisteredAccount = {
      name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email.trim().toLowerCase(),
      role: data.role,
      password: data.password,
    };
    setRegisteredUsers((prev) => [...prev, newAcc]);
    loginUser({
      name: newAcc.name,
      phone: newAcc.phone,
      email: newAcc.email,
      role: newAcc.role,
    });
    return { ok: true, message: "Account created!" };
  };

  const authenticateUser = (identifier: string, password: string) => {
    const clean = identifier.trim().toLowerCase();
    const found = registeredUsers.find(
      (u) =>
        (u.email.toLowerCase() === clean || u.phone.toLowerCase() === clean) &&
        u.password === password
    );
    if (!found) {
      return {
        ok: false,
        message: "Invalid credentials. Create an account or use Quick Demo.",
      };
    }
    loginUser({
      name: found.name,
      phone: found.phone,
      email: found.email,
      role: found.role,
    });
    return { ok: true, message: "Signed in!" };
  };

  const resetAccountPassword = (identifier: string, newPassword: string) => {
    const clean = identifier.trim().toLowerCase();
    const idx = registeredUsers.findIndex(
      (u) => u.email.toLowerCase() === clean || u.phone.toLowerCase() === clean
    );
    if (idx === -1) {
      return {
        ok: false,
        message: "No account found with that email or phone.",
      };
    }
    setRegisteredUsers((prev) =>
      prev.map((u, i) => (i === idx ? { ...u, password: newPassword } : u))
    );
    showToast("Password updated!");
    return { ok: true, message: "Password updated! Please sign in." };
  };

  const logoutUser = () => {
    setUser(null);
    setSellerUnlocked(false);
    showToast("Signed out");
  };

  const addSavedAddress = (addr: Omit<SavedAddress, "id">) => {
    const next: SavedAddress = { ...addr, id: `addr-${Date.now()}` };
    setSavedAddresses((prev) => [next, ...prev]);
    setPincode(addr.pincode);
    showToast(`Saved "${addr.label}" address`);
  };

  const deleteSavedAddress = (id: string) => {
    setSavedAddresses((prev) => prev.filter((a) => a.id !== id));
    showToast("Address removed");
  };

  const unlockSeller = (pin: string) => {
    if (pin.trim() === "1234") {
      setSellerUnlocked(true);
      showToast("Seller Dashboard unlocked");
      return true;
    }
    return false;
  };

  const lockSeller = () => {
    setSellerUnlocked(false);
    showToast("Seller Dashboard locked");
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <StoreContext.Provider
      value={{
        hydrated,
        hasSeenOnboarding,
        completeOnboarding,
        resetOnboarding,
        products,
        cart,
        wishlist,
        orders,
        user,
        savedAddresses,
        notifications,
        sellerUnlocked,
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
        registerAccount,
        authenticateUser,
        resetAccountPassword,
        loginUser,
        logoutUser,
        addSavedAddress,
        deleteSavedAddress,
        unlockSeller,
        lockSeller,
        markAllNotificationsRead,
        showToast,
        cartSubtotal,
        cartDiscount,
        cartDeliveryFee,
        cartTotal,
        cartCount,
        unreadNotifications,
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
