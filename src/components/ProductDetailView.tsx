"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { RatingStars } from "@/components/RatingStars";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

const VIEW_MODES = [
  { label: "Studio View", transformClass: "scale-100" },
  { label: "Detail Zoom", transformClass: "scale-125" },
  { label: "Angled Focus", transformClass: "scale-110 -rotate-3" },
];

export function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeSlide, setActiveSlide] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? VIEW_MODES.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev === VIEW_MODES.length - 1 ? 0 : prev + 1));
  };

  return (
    <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 flex-1">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[#0B5AA8] hover:underline font-medium"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Products
        </Link>
        <span className="text-slate-400">/</span>
        <Link
          href={`/?category=${product.category.toLowerCase()}`}
          className="text-slate-600 hover:text-[#0B5AA8] transition"
        >
          {product.category}
        </Link>
        <span className="text-slate-400">/</span>
        <span className="text-[#0F2744] font-medium truncate">
          {product.title}
        </span>
      </nav>

      {/* Main 2-column Product Detail Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Left: Image Section (Carousel) */}
        <div className="space-y-4">
          <div className="relative aspect-square w-full rounded-xl bg-white border border-slate-100 overflow-hidden flex items-center justify-center">
            <Image
              src={product.image}
              alt={`${product.title} - ${VIEW_MODES[activeSlide].label}`}
              fill
              priority
              unoptimized={product.image.endsWith(".svg")}
              sizes="(max-width: 1024px) 100vw, 520px"
              className={`object-contain p-6 transition-transform duration-300 ${VIEW_MODES[activeSlide].transformClass}`}
            />

            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Previous image view"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-slate-200 text-[#0F2744] flex items-center justify-center shadow-xs transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Next image view"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-slate-200 text-[#0F2744] flex items-center justify-center shadow-xs transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-slate-100 text-xs font-medium text-slate-600">
              {VIEW_MODES[activeSlide].label}
            </span>
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-3 gap-3">
            {VIEW_MODES.map((view, idx) => (
              <button
                key={view.label}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`relative aspect-[4/3] rounded-lg bg-white border overflow-hidden transition cursor-pointer ${
                  activeSlide === idx
                    ? "border-[#0B5AA8] ring-2 ring-[#0B5AA8]/20"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <Image
                  src={product.image}
                  alt={view.label}
                  fill
                  unoptimized={product.image.endsWith(".svg")}
                  sizes="140px"
                  className={`object-contain p-2 ${view.transformClass}`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Details Section */}
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Link
              href={`/?category=${product.category.toLowerCase()}`}
              className="inline-block px-3 py-1 rounded-full bg-blue-50 text-[#0B5AA8] text-xs font-semibold hover:bg-blue-100 transition"
            >
              {product.category}
            </Link>
            <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
              Brand: {product.brand}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2744] tracking-tight">
            {product.title}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <RatingStars
              rating={product.rating}
              reviewCount={product.reviewCount}
              showValue
            />
          </div>

          <p className="text-3xl font-bold text-[#0F2744] mt-5">
            ${product.price}
          </p>

          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            {product.description}
          </p>

          {/* Specifications */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            <h2 className="text-sm font-semibold text-[#0F2744] mb-3">
              Key Specifications
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="bg-[#F6F8FC] rounded-lg px-3.5 py-2.5"
                >
                  <dt className="text-xs text-slate-500">{spec.label}</dt>
                  <dd className="text-sm font-medium text-[#0F2744] mt-0.5">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Quantity Selector + Add to Cart */}
          <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="inline-flex items-center justify-between border border-slate-200 rounded-lg h-11 px-2 bg-white sm:w-36">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-8 rounded-md hover:bg-slate-100 flex items-center justify-center text-[#0F2744] transition cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span
                className="text-sm font-semibold text-[#0F2744] min-w-[2ch] text-center"
                aria-live="polite"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                aria-label="Increase quantity"
                className="w-8 h-8 rounded-md hover:bg-slate-100 flex items-center justify-center text-[#0F2744] transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className={`flex-1 h-11 px-6 rounded-lg text-sm font-semibold transition flex items-center justify-center gap-2 cursor-pointer ${
                justAdded
                  ? "bg-emerald-600 text-white"
                  : "bg-[#0B5AA8] hover:bg-[#094A8C] text-white"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Added {quantity} to Cart</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                  <span>
                    Add to Cart &mdash; ${product.price * quantity}
                  </span>
                </>
              )}
            </button>

            {justAdded && (
              <Link
                href="/cart"
                className="h-11 px-4 rounded-lg border border-[#0B5AA8] text-[#0B5AA8] hover:bg-blue-50 text-sm font-semibold inline-flex items-center justify-center transition"
              >
                View Cart
              </Link>
            )}
          </div>

          {/* Fulfillment highlights */}
          <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#0B5AA8] shrink-0" />
              <span>Free express shipping on all orders</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0B5AA8] shrink-0" />
              <span>1-year manufacturer warranty</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-8 bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-xl font-bold text-[#0F2744]">
              Customer Reviews
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Average rating {product.rating.toFixed(1)} out of 5 ({product.reviewCount} verified ratings)
            </p>
          </div>
          <RatingStars rating={product.rating} showValue />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {product.reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-xl bg-[#F6F8FC] p-4 border border-slate-100"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-sm font-semibold text-[#0F2744]">
                  {review.author}
                </span>
                <span className="text-xs text-slate-400">{review.date}</span>
              </div>
              <RatingStars rating={review.rating} />
              <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                {review.comment}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-bold text-[#0F2744] mb-4">
            Related in {product.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                href={`/product/${item.id}`}
                className="bg-white rounded-xl p-4 border border-slate-100 shadow-xs hover:shadow-md transition flex items-center gap-4 group"
              >
                <div className="relative w-20 h-20 rounded-lg bg-white shrink-0 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized={item.image.endsWith(".svg")}
                    sizes="80px"
                    className="object-contain p-1 group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#0F2744] group-hover:text-[#0B5AA8] truncate">
                    {item.title}
                  </h3>
                  <p className="text-sm font-bold text-[#0F2744] mt-0.5">
                    ${item.price}
                  </p>
                  <div className="mt-1">
                    <RatingStars rating={item.rating} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
