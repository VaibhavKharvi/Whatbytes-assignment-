"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingCart } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { RatingStars } from "@/components/RatingStars";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "featured";
}

export function ProductCard({
  product,
  variant = "default",
}: ProductCardProps) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  if (variant === "featured") {
    return (
      <article className="lg:col-span-2 bg-white rounded-xl p-5 shadow-[0_1px_4px_rgba(15,39,68,0.06)] hover:shadow-md border border-slate-100/90 transition grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
        <Link
          href={`/product/${product.id}`}
          className="relative aspect-[4/3] sm:aspect-square w-full max-h-[260px] rounded-lg bg-white overflow-hidden group"
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            unoptimized={product.image.endsWith(".svg")}
            sizes="(max-width: 640px) 100vw, 320px"
            className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="flex flex-col">
          <Link
            href={`/product/${product.id}`}
            className="text-xl font-bold text-[#0F2744] hover:text-[#0B5AA8] transition"
          >
            {product.title}
          </Link>
          <p className="text-lg font-bold text-[#0F2744] mt-1">
            ${product.price}
          </p>

          <div className="mt-2">
            <RatingStars rating={product.rating} />
          </div>

          <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed line-clamp-3">
            {product.description}
          </p>

          <div className="mt-3">
            <span className="block text-xs text-slate-400">Category</span>
            <span className="text-sm font-medium text-[#0F2744]">
              {product.category}
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`mt-4 w-full sm:w-4/5 h-10 rounded-lg text-sm font-medium transition flex items-center justify-center gap-1.5 cursor-pointer ${
              justAdded
                ? "bg-emerald-600 text-white"
                : "bg-[#0B5AA8] hover:bg-[#094A8C] text-white"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Added to Cart</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white rounded-xl p-4 shadow-[0_1px_4px_rgba(15,39,68,0.06)] hover:shadow-md border border-slate-100/90 transition flex flex-col justify-between">
      <Link href={`/product/${product.id}`} className="group block">
        <div className="relative aspect-[4/3] w-full mb-3 rounded-lg bg-white overflow-hidden">
          <Image
            src={product.image}
            alt={product.title}
            fill
            unoptimized={product.image.endsWith(".svg")}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
            className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <h3 className="text-[15px] font-semibold text-[#0F2744] group-hover:text-[#0B5AA8] transition leading-snug line-clamp-2 min-h-[2.4rem]">
          {product.title}
        </h3>
        <p className="text-[15px] font-bold text-[#0F2744] mt-1">
          ${product.price}
        </p>
        <div className="mt-1.5">
          <RatingStars rating={product.rating} />
        </div>
      </Link>

      <button
        type="button"
        onClick={handleAdd}
        className={`mt-3 w-full h-9 rounded-lg text-sm font-medium transition flex items-center justify-center gap-1.5 cursor-pointer ${
          justAdded
            ? "bg-emerald-600 text-white"
            : "bg-[#0B5AA8] hover:bg-[#094A8C] text-white"
        }`}
      >
        {justAdded ? (
          <>
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>Added</span>
          </>
        ) : (
          <span>Add to Cart</span>
        )}
      </button>
    </article>
  );
}
