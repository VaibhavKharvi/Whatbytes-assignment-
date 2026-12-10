import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductById, PRODUCTS } from "@/data/products";
import { ProductDetailView } from "@/components/ProductDetailView";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Product Not Found | WhatBytes Store",
    };
  }

  return {
    title: `${product.title} ($${product.price}) | WhatBytes Store`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter(
    (item) => item.category === product.category && item.id !== product.id
  ).slice(0, 3);

  return (
    <ProductDetailView product={product} relatedProducts={relatedProducts} />
  );
}
