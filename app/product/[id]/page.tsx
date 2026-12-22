import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, findProductByParam } from "@/data/products";
import { ProductDetailView } from "@/components/ProductDetailView";

export function generateStaticParams() {
  return PRODUCTS.flatMap((product) => [
    { id: product.slug },
    { id: product.id },
  ]);
}

export async function generateMetadata({
  params,
}: PageProps<"/product/[id]">): Promise<Metadata> {
  const { id } = await params;
  const product = findProductByParam(id);

  if (!product) {
    return { title: "Saree Design Not Found" };
  }

  return {
    title: `${product.name} (${product.designCode})`,
    description: product.description.en,
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/product/[id]">) {
  const { id } = await params;
  const product = findProductByParam(id);

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} />;
}
