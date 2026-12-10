import React, { Suspense } from "react";
import { ProductCatalog } from "@/components/ProductCatalog";

function CatalogFallback() {
  return (
    <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
      <div className="flex flex-col lg:flex-row gap-7">
        <div className="w-full lg:w-[250px] h-[420px] rounded-xl bg-slate-200/70 animate-pulse" />
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="h-72 rounded-xl bg-white border border-slate-100 animate-pulse"
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <ProductCatalog />
    </Suspense>
  );
}
