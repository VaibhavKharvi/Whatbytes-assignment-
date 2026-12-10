"use client";

import React from "react";
import { BRANDS, CATEGORIES, MAX_CATALOG_PRICE } from "@/data/products";
import { ProductCategory } from "@/types/product";

interface FilterSidebarProps {
  selectedCategory: "All" | ProductCategory;
  selectedBrand: string;
  minPrice: number;
  maxPrice: number;
  onCategoryChange: (category: "All" | ProductCategory) => void;
  onBrandChange: (brand: string) => void;
  onPriceChange: (min: number, max: number) => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
}

export function FilterSidebar({
  selectedCategory,
  selectedBrand,
  minPrice,
  maxPrice,
  onCategoryChange,
  onBrandChange,
  onPriceChange,
  onResetFilters,
  hasActiveFilters,
}: FilterSidebarProps) {
  const minPercent = (minPrice / MAX_CATALOG_PRICE) * 100;
  const maxPercent = (Math.min(maxPrice, MAX_CATALOG_PRICE) / MAX_CATALOG_PRICE) * 100;

  const handleMinSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextMin = Math.min(Number(e.target.value), maxPrice - 20);
    onPriceChange(Math.max(0, nextMin), maxPrice);
  };

  const handleMaxSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextMax = Math.max(Number(e.target.value), minPrice + 20);
    onPriceChange(minPrice, Math.min(MAX_CATALOG_PRICE, nextMax));
  };

  const handleQuickMaxChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const cap = Number(e.target.value);
    const clampedCap = Math.min(cap, MAX_CATALOG_PRICE);
    onPriceChange(Math.min(minPrice, clampedCap - 20), clampedCap);
  };

  return (
    <aside className="w-full lg:w-[250px] shrink-0 space-y-5">
      {/* Primary Blue Filters Card */}
      <div className="bg-[#0B5AA8] text-white rounded-xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold tracking-tight">Filters</h2>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="text-xs font-medium text-blue-100 hover:text-white underline underline-offset-2 cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div>
          <h3 className="text-sm font-medium mb-3">Category</h3>
          <div className="space-y-2.5" role="radiogroup" aria-label="Category">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <label
                  key={category}
                  className="flex items-center gap-3 cursor-pointer text-sm select-none group"
                >
                  <input
                    type="radio"
                    name="category"
                    value={category}
                    checked={isSelected}
                    onChange={() => onCategoryChange(category)}
                    className="sr-only"
                  />
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center transition ${
                      isSelected
                        ? "border-2 border-white"
                        : "border border-white/60 group-hover:border-white"
                    }`}
                    aria-hidden="true"
                  >
                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    )}
                  </span>
                  <span
                    className={
                      isSelected
                        ? "font-medium text-white"
                        : "text-blue-50/90 group-hover:text-white"
                    }
                  >
                    {category}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Price Range Slider */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium">Price</h3>
            <span className="text-xs text-blue-100">
              ${minPrice} &ndash; ${maxPrice}
            </span>
          </div>

          <div className="relative h-6 flex items-center">
            {/* Background track */}
            <div className="w-full h-1 rounded-full bg-white/35 relative">
              <div
                className="h-1 rounded-full bg-white absolute top-0"
                style={{
                  left: `${minPercent}%`,
                  width: `${Math.max(0, maxPercent - minPercent)}%`,
                }}
              />
            </div>

            {/* Dual range inputs */}
            <input
              type="range"
              min={0}
              max={MAX_CATALOG_PRICE}
              step={10}
              value={minPrice}
              onChange={handleMinSlider}
              aria-label="Minimum price"
              className="price-range-slider absolute inset-0 w-full h-full z-10"
            />
            <input
              type="range"
              min={0}
              max={MAX_CATALOG_PRICE}
              step={10}
              value={Math.min(maxPrice, MAX_CATALOG_PRICE)}
              onChange={handleMaxSlider}
              aria-label="Maximum price"
              className="price-range-slider absolute inset-0 w-full h-full z-20"
            />
          </div>

          <div className="flex items-center justify-between text-xs text-blue-50 mt-1 font-medium">
            <span>{minPrice}</span>
            <span>{maxPrice}</span>
          </div>
        </div>
      </div>

      {/* Secondary White Card: Brand & Max Price */}
      <div className="bg-white text-[#0F2744] rounded-xl p-5 shadow-sm border border-slate-100">
        <h3 className="text-base font-semibold mb-3">Brand</h3>
        <div className="space-y-2.5" role="radiogroup" aria-label="Brand">
          {BRANDS.map((brand) => {
            const isSelected = selectedBrand === brand;
            return (
              <label
                key={brand}
                className="flex items-center gap-3 cursor-pointer text-sm select-none group"
              >
                <input
                  type="radio"
                  name="brand"
                  value={brand}
                  checked={isSelected}
                  onChange={() => onBrandChange(brand)}
                  className="sr-only"
                />
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center transition ${
                    isSelected
                      ? "border-[5px] border-[#0B5AA8] bg-white"
                      : "border border-slate-300 group-hover:border-slate-400"
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={
                    isSelected
                      ? "font-medium text-[#0F2744]"
                      : "text-slate-600 group-hover:text-[#0F2744]"
                  }
                >
                  {brand}
                </span>
              </label>
            );
          })}
        </div>

        <div className="mt-5">
          <label
            htmlFor="quick-max-price"
            className="block text-sm font-semibold mb-2 text-[#0F2744]"
          >
            Price
          </label>
          <select
            id="quick-max-price"
            value={
              maxPrice <= 250
                ? 250
                : maxPrice <= 500
                  ? 500
                  : 1000
            }
            onChange={handleQuickMaxChange}
            className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm text-[#0F2744] focus:outline-none focus:border-[#0B5AA8] focus:ring-2 focus:ring-[#0B5AA8]/15 cursor-pointer"
          >
            <option value={250}>Up to $250</option>
            <option value={500}>Up to $500</option>
            <option value={1000}>Up to $1000</option>
          </select>
        </div>
      </div>
    </aside>
  );
}
