"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/ui/ProductCard";
import { getAllProducts, getAllCategories } from "@/lib/products";
import type { Category } from "@/lib/products";

export default function ProductsGrid() {
  const allProducts = getAllProducts();
  const categories = getAllCategories();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredProducts =
    selectedCategory === "all"
      ? allProducts
      : allProducts.filter((p) => p.categorySlug === selectedCategory);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-secondary pt-24">
        <div className="absolute inset-0 bg-[url('/images/pattern-overlay.svg')] opacity-5" />
        <div className="relative section-padding pb-8">
          <div className="container-default text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              {allProducts.length} Products Across {categories.length} Categories
            </span>
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
              Our Products
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-white/75 leading-relaxed">
              Explore our complete range of premium Indian agricultural products
              — each sourced, processed, and packaged to meet international
              export standards.
            </p>
          </div>
        </div>
        <div className="h-16 bg-background rounded-t-[2.5rem]" />
      </section>

      {/* Filter + Grid */}
      <section className="section-padding bg-background -mt-4">
        <div className="container-default">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-10 md:mb-14">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedCategory === "all"
                  ? "bg-primary text-white shadow-md"
                  : "bg-card text-muted-foreground border border-border hover:border-primary/30 hover:text-foreground"
              }`}
            >
              All Products
              <span className="ml-1.5 text-xs opacity-75">
                ({allProducts.length})
              </span>
            </button>
            {categories.map((category: Category) => {
              const count = allProducts.filter(
                (p) => p.categorySlug === category.slug
              ).length;
              return (
                <button
                  key={category.slug}
                  onClick={() => setSelectedCategory(category.slug)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category.slug
                      ? "bg-primary text-white shadow-md"
                      : "bg-card text-muted-foreground border border-border hover:border-primary/30 hover:text-foreground"
                  }`}
                >
                  {category.name}
                  <span className="ml-1.5 text-xs opacity-75">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {filteredProducts.length}
              </span>{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
              {selectedCategory !== "all" && (
                <>
                  {" "}
                  in{" "}
                  <span className="font-medium text-foreground">
                    {categories.find((c) => c.slug === selectedCategory)?.name}
                  </span>
                </>
              )}
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.slug} product={product} index={index} />
            ))}
          </div>

          {/* Empty state */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground">
                No products found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
