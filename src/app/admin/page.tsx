"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  ImagePlus,
  IndianRupee,
  Lock,
  Package,
  Plus,
  ShoppingCart,
  Trash2,
  Unlock,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl, formatINR } from "@/lib/catalog";
import { CategoryId, OrderStatus } from "@/lib/types";

const ORDER_STATUSES: OrderStatus[] = [
  "Placed",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

const CATEGORY_IMAGES: Record<Exclude<CategoryId, "all">, string> = {
  electronics: "/images/electronics.jpg",
  fashion: "/images/fashion.jpg",
  home: "/images/home-decor.jpg",
  groceries: "/images/groceries.jpg",
  footwear: "/images/sneakers.jpg",
};

export default function AdminDashboardPage() {
  const {
    products,
    orders,
    sellerUnlocked,
    unlockSeller,
    lockSeller,
    addProduct,
    deleteProduct,
    updateProductStock,
    updateOrderStatus,
  } = useStore();

  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);

  const [tab, setTab] = useState<"orders" | "products">("orders");
  const [showAddForm, setShowAddForm] = useState(false);

  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] =
    useState<Exclude<CategoryId, "all">>("electronics");
  const [price, setPrice] = useState("1999");
  const [mrp, setMrp] = useState("2499");
  const [stock, setStock] = useState("15");
  const [description, setDescription] = useState("");
  const [customImage, setCustomImage] = useState<string>("");

  if (!sellerUnlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="rounded-3xl border border-[#EAE5DD] bg-white p-8 text-center shadow-sm space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E85D22]/10 text-[#E85D22]">
            <Lock className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-zinc-900">
              Seller Dashboard Locked
            </h1>
            <p className="mt-1 text-xs text-zinc-500">
              Enter your 4-digit Seller PIN to manage inventory &amp; orders.
              (Demo PIN: <strong className="font-mono">1234</strong>)
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!unlockSeller(pinInput)) {
                setPinError(true);
              } else {
                setPinError(false);
                setPinInput("");
              }
            }}
            className="space-y-3"
          >
            <input
              type="password"
              maxLength={4}
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setPinError(false);
              }}
              placeholder="Enter 4-digit PIN (1234)"
              className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-4 py-3 text-center font-mono text-lg tracking-widest focus:border-[#E85D22] focus:outline-none"
            />
            {pinError && (
              <p className="text-xs font-medium text-red-600">
                Incorrect PIN. Try 1234.
              </p>
            )}
            <button
              type="submit"
              className="w-full rounded-xl bg-zinc-900 py-3 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Unlock Seller Panel
            </button>
          </form>
        </div>
      </div>
    );
  }

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const lowStockCount = products.filter((p) => p.stock <= 5).length;

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCustomImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct({
      name: name.trim(),
      brand: brand.trim() || "Dukan Select",
      category,
      price: Number(price) || 999,
      mrp: Number(mrp) || 1299,
      rating: 4.8,
      reviewCount: 1,
      image: customImage.trim() || CATEGORY_IMAGES[category],
      badge: "New",
      stock: Number(stock) || 10,
      variants: ["Standard"],
      description:
        description.trim() || "Curated quality product added via Dukan Seller.",
      highlights: ["Quality checked by Dukan", "7-day easy return policy"],
      deliveryEstimate: "Tomorrow by 9 PM",
    });
    setName("");
    setBrand("");
    setDescription("");
    setCustomImage("");
    setShowAddForm(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
            Seller &amp; Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Manage Dukan inventory, upload product photos, and update order
            fulfillment.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={lockSeller}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE5DD] bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 cursor-pointer"
          >
            <Unlock className="h-3.5 w-3.5" />
            Lock Panel
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("products");
              setShowAddForm((s) => !s);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-[#E85D22] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#C94A14] transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#EAE5DD] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500">
            <span>Total Revenue</span>
            <IndianRupee className="h-4 w-4 text-[#E85D22]" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-zinc-900">
            {formatINR(totalRevenue)}
          </p>
        </div>

        <div className="rounded-2xl border border-[#EAE5DD] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500">
            <span>Total Orders</span>
            <ShoppingCart className="h-4 w-4 text-[#E85D22]" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-zinc-900">
            {orders.length}
          </p>
        </div>

        <div className="rounded-2xl border border-[#EAE5DD] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500">
            <span>Active Products</span>
            <Package className="h-4 w-4 text-[#E85D22]" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-zinc-900">
            {products.length}
          </p>
        </div>

        <div className="rounded-2xl border border-[#EAE5DD] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500">
            <span>Low Stock Alerts</span>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-zinc-900">
            {lowStockCount}
          </p>
        </div>
      </div>

      {/* Add Product Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddProduct}
          className="rounded-2xl border border-[#EAE5DD] bg-white p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-zinc-900">
            Add New Product to Dukan
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <input
              required
              type="text"
              placeholder="Product Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
            />
            <input
              type="text"
              placeholder="Brand (e.g. Svara Audio)"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
            />
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as Exclude<CategoryId, "all">)
              }
              className="rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
            >
              <option value="electronics">Electronics</option>
              <option value="fashion">Fashion</option>
              <option value="home">Home &amp; Kitchen</option>
              <option value="groceries">Groceries</option>
              <option value="footwear">Footwear</option>
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <input
              required
              type="number"
              placeholder="Sale Price (₹)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-mono focus:border-[#E85D22] focus:outline-none"
            />
            <input
              required
              type="number"
              placeholder="MRP (₹)"
              value={mrp}
              onChange={(e) => setMrp(e.target.value)}
              className="rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-mono focus:border-[#E85D22] focus:outline-none"
            />
            <input
              required
              type="number"
              placeholder="Initial Stock"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-mono focus:border-[#E85D22] focus:outline-none"
            />
          </div>

          {/* Image Upload or URL */}
          <div className="grid gap-4 sm:grid-cols-2 items-center">
            <label className="flex items-center gap-2.5 rounded-xl border border-dashed border-zinc-300 bg-[#FAF8F5] px-4 py-2.5 text-xs font-semibold text-zinc-700 hover:border-[#E85D22] cursor-pointer">
              <ImagePlus className="h-4 w-4 text-[#E85D22]" />
              <span>
                {customImage ? "Image selected ✓" : "Upload Product Photo"}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageFile}
                className="hidden"
              />
            </label>
            <input
              type="url"
              placeholder="Or paste image URL (optional)"
              value={customImage.startsWith("data:") ? "" : customImage}
              onChange={(e) => setCustomImage(e.target.value)}
              className="rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-xs focus:border-[#E85D22] focus:outline-none"
            />
          </div>

          <textarea
            rows={2}
            placeholder="Short product description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="rounded-xl border border-[#EAE5DD] px-4 py-2 text-xs font-semibold text-zinc-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-zinc-900 px-5 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
            >
              Publish Product
            </button>
          </div>
        </form>
      )}

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#EAE5DD]">
        <button
          type="button"
          onClick={() => setTab("orders")}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
            tab === "orders"
              ? "border-[#E85D22] text-[#E85D22]"
              : "border-transparent text-zinc-500 hover:text-zinc-900"
          }`}
        >
          Orders ({orders.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("products")}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
            tab === "products"
              ? "border-[#E85D22] text-[#E85D22]"
              : "border-transparent text-zinc-500 hover:text-zinc-900"
          }`}
        >
          Inventory ({products.length})
        </button>
      </div>

      {/* Orders Table */}
      {tab === "orders" && (
        <div className="overflow-x-auto rounded-2xl border border-[#EAE5DD] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EAE5DD] bg-[#FAF8F5] text-xs font-semibold uppercase text-zinc-500">
              <tr>
                <th className="px-5 py-3.5">Order ID</th>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Items</th>
                <th className="px-5 py-3.5">Total</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE5DD]">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-[#FAF8F5]/60">
                  <td className="px-5 py-4 font-mono font-bold text-zinc-900">
                    {order.id}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-zinc-900">
                      {order.address.fullName}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {order.address.city} · {order.paymentMethod}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-zinc-600">
                    {order.items.reduce((s, i) => s + i.quantity, 0)} items
                  </td>
                  <td className="px-5 py-4 font-mono font-bold text-zinc-900">
                    {formatINR(order.total)}
                  </td>
                  <td className="px-5 py-4">
                    <select
                      aria-label={`Status for ${order.id}`}
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(
                          order.id,
                          e.target.value as OrderStatus
                        )
                      }
                      className="rounded-lg border border-[#EAE5DD] bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-800 focus:border-[#E85D22] focus:outline-none"
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Products Inventory Table */}
      {tab === "products" && (
        <div className="overflow-x-auto rounded-2xl border border-[#EAE5DD] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EAE5DD] bg-[#FAF8F5] text-xs font-semibold uppercase text-zinc-500">
              <tr>
                <th className="px-5 py-3.5">Product</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Price</th>
                <th className="px-5 py-3.5">Stock</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE5DD]">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-[#FAF8F5]/60">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={assetUrl(p.image)}
                        alt={p.name}
                        className="h-10 w-10 rounded-lg object-cover shrink-0"
                      />
                      <div>
                        <p className="font-semibold text-zinc-900">{p.name}</p>
                        <p className="text-xs text-zinc-500">{p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 capitalize text-zinc-600">
                    {p.category}
                  </td>
                  <td className="px-5 py-4 font-mono font-bold text-zinc-900">
                    {formatINR(p.price)}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateProductStock(p.id, p.stock - 1)}
                        className="h-6 w-6 rounded-md border border-[#EAE5DD] text-xs font-bold hover:bg-zinc-100"
                      >
                        -
                      </button>
                      <span
                        className={`font-mono text-xs font-bold w-6 text-center ${
                          p.stock <= 5 ? "text-amber-600" : "text-zinc-900"
                        }`}
                      >
                        {p.stock}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateProductStock(p.id, p.stock + 1)}
                        className="h-6 w-6 rounded-md border border-[#EAE5DD] text-xs font-bold hover:bg-zinc-100"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => deleteProduct(p.id)}
                      aria-label={`Delete ${p.name}`}
                      className="rounded-lg p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
