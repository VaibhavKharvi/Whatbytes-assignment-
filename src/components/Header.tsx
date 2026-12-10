"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, ShoppingCart, User, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

function HeaderSearchInput() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [draftQuery, setDraftQuery] = useState<string | null>(null);

  const query = draftQuery !== null ? draftQuery : urlQuery;

  const updateSearchUrl = (nextQuery: string) => {
    const params = new URLSearchParams(
      pathname === "/" ? searchParams.toString() : ""
    );
    const trimmed = nextQuery.trim();
    if (trimmed) {
      params.set("q", trimmed);
    } else {
      params.delete("q");
    }
    const qs = params.toString();
    router.replace(qs ? `/?${qs}` : "/", { scroll: false });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = e.target.value;
    setDraftQuery(nextValue);
    if (pathname === "/") {
      updateSearchUrl(nextValue);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDraftQuery(null);
    updateSearchUrl(query);
  };

  const handleClear = () => {
    setDraftQuery(null);
    if (pathname === "/") {
      updateSearchUrl("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex-1 max-w-md mx-2 sm:mx-6"
      role="search"
    >
      <Search
        className="w-4 h-4 text-blue-100/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
        aria-hidden="true"
      />
      <input
        type="search"
        value={query}
        onChange={handleChange}
        onBlur={() => {
          if (pathname === "/") {
            setDraftQuery(null);
          }
        }}
        placeholder="Search for products..."
        aria-label="Search for products"
        className="w-full h-10 pl-10 pr-9 rounded-lg bg-[#0A5198] border border-white/40 text-sm text-white placeholder:text-blue-100/80 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/25 transition [&::-webkit-search-cancel-button]:hidden"
      />
      {query && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-blue-100/80 hover:text-white p-0.5 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </form>
  );
}

export function Header() {
  const { totalItems, isHydrated } = useCart();

  return (
    <header className="bg-[#0B5AA8] text-white sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-white hover:opacity-95 transition shrink-0"
        >
          Logo
        </Link>

        <Suspense
          fallback={
            <div className="flex-1 max-w-md mx-2 sm:mx-6 h-10 rounded-lg bg-[#0A5198] border border-white/40" />
          }
        >
          <HeaderSearchInput />
        </Suspense>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="/cart"
            aria-label={`Shopping cart with ${isHydrated ? totalItems : 0} items`}
            className="relative inline-flex items-center gap-2 bg-[#032A54] hover:bg-[#022042] text-white text-sm font-semibold px-4 py-2 rounded-lg transition shadow-xs"
          >
            <ShoppingCart className="w-4 h-4" aria-hidden="true" />
            <span>Cart</span>
            {isHydrated && totalItems > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-white text-[#032A54] text-xs font-bold leading-none">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label="User profile"
            title="Account"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#032A54]/85 hover:bg-[#022042] border border-white/25 text-white transition cursor-pointer"
          >
            <User className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
