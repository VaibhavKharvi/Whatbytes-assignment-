"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    items,
    isHydrated,
    totalItems,
    subtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const estimatedTax = Math.round(subtotal * 0.08 * 100) / 100;
  const orderTotal = Math.round((subtotal + estimatedTax) * 100) / 100;

  const handleCheckout = () => {
    setOrderPlaced(true);
    clearCart();
  };

  if (!isHydrated) {
    return (
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        <div className="h-8 w-44 rounded-lg bg-slate-200 animate-pulse mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          <div className="lg:col-span-2 h-64 rounded-2xl bg-white border border-slate-100 animate-pulse" />
          <div className="h-64 rounded-2xl bg-white border border-slate-100 animate-pulse" />
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 flex-1">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B5AA8] hover:underline mb-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Continue Shopping
          </Link>
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#0F2744] tracking-tight">
            Shopping Cart
            {totalItems > 0 && (
              <span className="text-base font-medium text-slate-500 ml-2">
                ({totalItems} {totalItems === 1 ? "item" : "items"})
              </span>
            )}
          </h1>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-sm font-medium text-rose-600 hover:text-rose-700 hover:underline cursor-pointer"
          >
            Clear Cart
          </button>
        )}
      </div>

      {orderPlaced ? (
        <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm p-10 text-center max-w-xl mx-auto">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-[#0F2744]">
            Order Placed Successfully!
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Thank you for shopping with WhatBytes Store. Your items are being
            prepared for express delivery.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-[#0B5AA8] hover:bg-[#094A8C] text-white text-sm font-semibold transition"
          >
            Back to Product Listing
          </Link>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-blue-50 text-[#0B5AA8] flex items-center justify-center mb-4">
            <ShoppingBag className="w-8 h-8" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-semibold text-[#0F2744]">
            Your cart is empty
          </h2>
          <p className="text-sm text-slate-500 mt-1.5 max-w-md">
            Looks like you haven&apos;t added any products yet. Explore our
            catalog to find electronics, clothing, and home essentials.
          </p>
          <Link
            href="/"
            className="mt-6 px-6 py-2.5 rounded-lg bg-[#0B5AA8] hover:bg-[#094A8C] text-white text-sm font-semibold transition"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="bg-white rounded-xl border border-slate-100 shadow-xs p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <Link
                  href={`/product/${product.id}`}
                  className="relative w-24 h-24 rounded-lg bg-white border border-slate-100 shrink-0 overflow-hidden mx-auto sm:mx-0"
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    unoptimized={product.image.endsWith(".svg")}
                    sizes="96px"
                    className="object-contain p-1.5"
                  />
                </Link>

                <div className="flex-1 min-w-0 text-center sm:text-left">
                  <Link
                    href={`/product/${product.id}`}
                    className="text-base font-semibold text-[#0F2744] hover:text-[#0B5AA8] transition"
                  >
                    {product.title}
                  </Link>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {product.category} &middot; {product.brand}
                  </p>
                  <p className="text-sm font-bold text-[#0F2744] mt-1.5">
                    ${product.price} each
                  </p>
                </div>

                {/* Quantity + Line Price + Remove */}
                <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  <div className="inline-flex items-center border border-slate-200 rounded-lg h-9 px-1.5 bg-white">
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      aria-label={`Decrease quantity of ${product.title}`}
                      className="w-7 h-7 rounded hover:bg-slate-100 flex items-center justify-center text-[#0F2744] transition cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-semibold text-[#0F2744] min-w-[2.2ch] text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      aria-label={`Increase quantity of ${product.title}`}
                      className="w-7 h-7 rounded hover:bg-slate-100 flex items-center justify-center text-[#0F2744] transition cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right min-w-[70px]">
                    <p className="text-base font-bold text-[#0F2744]">
                      ${(product.price * quantity).toFixed(2)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(product.id)}
                    aria-label={`Remove ${product.title} from cart`}
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Card */}
          <aside className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sticky top-24">
            <h2 className="text-lg font-bold text-[#0F2744] mb-4">
              Price Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between text-slate-600">
                <span>Subtotal ({totalItems} items)</span>
                <span className="font-medium text-[#0F2744]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Shipping</span>
                <span className="font-medium text-emerald-600">Free</span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Estimated Tax (8%)</span>
                <span className="font-medium text-[#0F2744]">
                  ${estimatedTax.toFixed(2)}
                </span>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-base font-bold text-[#0F2744]">
                <span>Total</span>
                <span>${orderTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-6 w-full h-11 rounded-lg bg-[#0B5AA8] hover:bg-[#094A8C] text-white text-sm font-semibold transition cursor-pointer shadow-xs"
            >
              Proceed to Checkout
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}
