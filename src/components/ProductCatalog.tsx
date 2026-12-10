"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PackageSearch, SlidersHorizontal } from "lucide-react";
import {
  BRANDS,
  CATEGORIES,
  MAX_CATALOG_PRICE,
  PRODUCTS,
} from "@/data/products";
import { ProductCategory } from "@/types/product";
import { FilterSidebar } from "@/components/FilterSidebar";
import { ProductCard } from "@/components/ProductCard";

function parseCategory(raw: string | null): "All" | ProductCategory {
  if (!raw) return "All";
  const match = CATEGORIES.find(
    (cat) => cat.toLowerCase() === raw.toLowerCase()
  );
  return match ?? "All";
}

function parseBrand(raw: string | null): string {
  if (!raw) return "All";
  const match = BRANDS.find((b) => b.toLowerCase() === raw.toLowerCase());
  return match ?? "All";
}

function parsePriceRange(raw: string | null): [number, number] {
  if (!raw) return [0, MAX_CATALOG_PRICE];
  const parts = raw.split("-").map((n) => Number(n));
  if (parts.length !== 2 || Number.isNaN(parts[0]) || Number.isNaN(parts[1])) {
    return [0, MAX_CATALOG_PRICE];
  }
  const min = Math.max(0, Math.min(parts[0], MAX_CATALOG_PRICE));
  const max = Math.max(min, Math.min(parts[1], MAX_CATALOG_PRICE));
  return [min, max];
}

export function ProductCatalog() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const selectedCategory = parseCategory(searchParams.get("category"));
  const selectedBrand = parseBrand(searchParams.get("brand"));
  const [minPrice, maxPrice] = parsePriceRange(searchParams.get("price"));
  const searchQuery = (searchParams.get("q") ?? "").trim();

  const hasActiveFilters =
    selectedCategory !== "All" ||
    selectedBrand !== "All" ||
    minPrice !== 0 ||
    maxPrice !== MAX_CATALOG_PRICE ||
    searchQuery.length > 0;

  const updateUrl = (updates: {
    category?: "All" | ProductCategory;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    q?: string;
  }) => {
    const nextCategory = updates.category ?? selectedCategory;
    const nextBrand = updates.brand ?? selectedBrand;
    const nextMin = updates.minPrice ?? minPrice;
    const nextMax = updates.maxPrice ?? maxPrice;
    const nextQ = updates.q !== undefined ? updates.q : searchQuery;

    const params = new URLSearchParams();
    if (nextCategory !== "All") {
      params.set("category", nextCategory.toLowerCase());
    }
    if (nextBrand !== "All") {
      params.set("brand", nextBrand.toLowerCase());
    }
    if (nextMin !== 0 || nextMax !== MAX_CATALOG_PRICE) {
      params.set("price", `${nextMin}-${nextMax}`);
    }
    if (nextQ) {
      params.set("q", nextQ);
    }

    const qs = params.toString();
    router.replace(qs ? `/?${qs}` : "/", { scroll: false });
  };

  const handleResetFilters = () => {
    router.replace("/", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const qLower = searchQuery.toLowerCase();
    return PRODUCTS.filter((product) => {
      if (selectedCategory !== "All" && product.category !== selectedCategory) {
        return false;
      }
      if (selectedBrand !== "All" && product.brand !== selectedBrand) {
        return false;
      }
      if (product.price < minPrice || product.price > maxPrice) {
        return false;
      }
      if (qLower) {
        const haystack =
          `${product.title} ${product.category} ${product.brand} ${product.description}`.toLowerCase();
        if (!haystack.includes(qLower)) {
          return false;
        }
      }
      return true;
    });
  }, [selectedCategory, selectedBrand, minPrice, maxPrice, searchQuery]);

  return (
    <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 flex-1">
      {/* Mobile filter toggle */}
      <div className="flex items-center justify-between mb-4 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B5AA8] text-white text-sm font-medium shadow-xs cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
          <span>{mobileFiltersOpen ? "Hide Filters" : "Filters"}</span>
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-sm font-medium text-[#0B5AA8] hover:underline cursor-pointer"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-7 items-start">
        {/* Sidebar */}
        <div
          className={`w-full lg:w-[250px] shrink-0 ${
            mobileFiltersOpen ? "block" : "hidden lg:block"
          }`}
        >
          <FilterSidebar
            selectedCategory={selectedCategory}
            selectedBrand={selectedBrand}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onCategoryChange={(category) => updateUrl({ category })}
            onBrandChange={(brand) => updateUrl({ brand })}
            onPriceChange={(nextMin, nextMax) =>
              updateUrl({ minPrice: nextMin, maxPrice: nextMax })
            }
            onResetFilters={handleResetFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        {/* Product Grid Area */}
        <section className="flex-1 w-full min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h1 className="text-2xl sm:text-[26px] font-bold text-[#0F2744] tracking-tight">
              Product Listing
            </h1>
            <p className="text-sm text-slate-500">
              Showing {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
              {searchQuery ? ` for "${searchQuery}"` : ""}
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-10 text-center flex flex-col items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-blue-50 text-[#0B5AA8] flex items-center justify-center mb-4">
                <PackageSearch className="w-7 h-7" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold text-[#0F2744]">
                No products found
              </h2>
              <p className="text-sm text-slate-500 mt-1 max-w-md">
                Try adjusting your category, brand, price range, or search term
                to find what you are looking for.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 px-5 py-2.5 rounded-lg bg-[#0B5AA8] hover:bg-[#094A8C] text-white text-sm font-medium transition cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProducts.map((product) => {
                const useFeaturedLayout =
                  Boolean(product.featured) && filteredProducts.length >= 4;
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    variant={useFeaturedLayout ? "featured" : "default"}
                  />
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
