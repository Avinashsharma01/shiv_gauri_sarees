import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogueExplorer } from "@/components/CatalogueExplorer";

export const metadata: Metadata = {
  title: "Wholesale Saree Collections",
  description:
    "Browse illustrative Banarasi silk, Kanjivaram, designer organza, georgette, cotton and bridal sarees.",
};

export default function CollectionsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center font-serif text-xl text-[#380816]">
          Loading wholesale saree collections...
        </div>
      }
    >
      <CatalogueExplorer />
    </Suspense>
  );
}
