import type { Metadata } from "next";
import ProductsGrid from "@/components/products/ProductsGrid";

export const metadata: Metadata = {
  title: "Premium Agricultural Exports & Product Catalog — Ridhika Exim Ventures",
  description:
    "Browse our complete catalog of premium Indian exports: Aloe Vera gel, juice and powders, herbal powders, spices, pulses, chickpeas, beans, and cocopeat products.",
  openGraph: {
    title: "Product Catalog — Ridhika Exim Ventures",
    description:
      "Explore our premium selection of agricultural, herbal, and sustainable products sourced directly from India.",
    url: "https://ridhikaexim.com/products/",
  },
  alternates: {
    canonical: "https://ridhikaexim.com/products/",
  },
};

export default function ProductsPage() {
  return <ProductsGrid />;
}
